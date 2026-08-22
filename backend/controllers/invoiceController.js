import Invoice from "../models/Invoice.js";
import { getStripe } from "../utils/stripe.js";

// @desc    Get all invoices for current user or all (Admin)
// @route   GET /api/invoices
// @access  Private
export const getInvoices = async (req, res, next) => {
    try {
        let query = {};
        if (req.user.role === "patient") {
            query.patient = req.user._id;
        } else if (req.user.role === "doctor") {
            query.doctor = req.user._id;
        }

        const invoices = await Invoice.find(query)
            .populate("patient", "name email phone")
            .populate("doctor", "name")
            .populate("appointment")
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: invoices.length,
            invoices,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single invoice details
// @route   GET /api/invoices/:id
// @access  Private
export const getInvoiceById = async (req, res, next) => {
    try {
        const invoice = await Invoice.findById(req.params.id)
            .populate("patient", "name email phone patientProfile")
            .populate("doctor", "name doctorProfile")
            .populate("appointment");

        if (!invoice) {
            res.status(404);
            throw new Error("Invoice record not found");
        }

        // Authorization check
        if (
            req.user.role !== "admin" &&
            invoice.patient._id.toString() !== req.user._id.toString() &&
            invoice.doctor?._id.toString() !== req.user._id.toString()
        ) {
            res.status(403);
            throw new Error("Not authorized to view this billing record");
        }

        res.json({ success: true, invoice });
    } catch (error) {
        next(error);
    }
};

// @desc    Create Stripe payment intent for an invoice
// @route   POST /api/invoices/:id/create-payment-intent
// @access  Private (Patient/Admin)
export const createInvoicePaymentIntent = async (req, res, next) => {
    try {
        const invoice = await Invoice.findById(req.params.id);
        if (!invoice) {
            return res.status(404).json({
                success: false,
                message: "Invoice not found",
            });
        }

        // Authorization: only patient or admin can pay
        if (
            req.user.role !== "admin" &&
            invoice.patient.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to pay this invoice",
            });
        }

        const stripe = getStripe();
        const amount = Math.round((invoice.amountDue || invoice.amount) * 100);

        const paymentIntent = await stripe.paymentIntents.create({
            amount,
            currency: "usd",
            metadata: {
                userId: req.user._id.toString(),
                invoiceId: invoice._id.toString(),
                invoiceNumber: invoice.invoiceNumber,
                type: "invoice_payment",
            },
        });

        res.status(200).json({
            success: true,
            clientSecret: paymentIntent.client_secret,
            paymentIntentId: paymentIntent.id,
            amount: paymentIntent.amount / 100,
            currency: paymentIntent.currency,
            invoiceNumber: invoice.invoiceNumber,
        });
    } catch (error) {
        console.error("Stripe createInvoicePaymentIntent error:", error);
        // Fallback if Stripe not configured
        if (error.message?.includes("STRIPE_SECRET_KEY")) {
            const invoice = await Invoice.findById(req.params.id);
            const amount = invoice?.amountDue || invoice?.amount || 0;
            res.status(200).json({
                success: true,
                fallback: true,
                clientSecret: `pi_${Date.now()}_secret_${Math.random().toString(36).substring(2, 15)}`,
                paymentIntentId: `pi_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`,
                amount,
                invoiceNumber: invoice?.invoiceNumber,
            });
        } else {
            next(error);
        }
    }
};

// @desc    Pay an invoice
// @route   POST /api/invoices/:id/pay
// @access  Private (Patient/Admin)
export const payInvoice = async (req, res, next) => {
    try {
        const invoice = await Invoice.findById(req.params.id);
        if (!invoice) {
            res.status(404);
            throw new Error("Invoice not found");
        }

        // Authorization
        if (
            req.user.role !== "admin" &&
            invoice.patient.toString() !== req.user._id.toString()
        ) {
            res.status(403);
            throw new Error("Not authorized to pay this invoice");
        }

        invoice.status = "paid";
        invoice.paidAt = new Date();
        invoice.paymentMethod = req.body.paymentMethod || "Credit Card";
        if (req.body.transactionId) {
            invoice.transactionId = req.body.transactionId;
        }
        if (req.body.cardLast4) {
            invoice.cardLast4 = req.body.cardLast4;
        }
        await invoice.save();

        // Populate for response
        const populatedInvoice = await Invoice.findById(invoice._id)
            .populate("patient", "name email phone")
            .populate("doctor", "name")
            .populate("appointment");

        res.json({
            success: true,
            message: `Invoice ${invoice.invoiceNumber} paid successfully`,
            invoice: populatedInvoice,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create a new invoice (Doctor / Admin only)
// @route   POST /api/invoices
// @access  Private (Doctor/Admin)
export const createInvoice = async (req, res, next) => {
    try {
        const {
            patientId,
            doctorId,
            appointmentId,
            description,
            category,
            items,
            amount,
            insuranceCoverage,
            dueDate,
            paymentMethod,
        } = req.body;

        const count = await Invoice.countDocuments();
        const invoiceNumber = `INV-${new Date().getFullYear()}-${String(count + 1).padStart(5, "0")}`;

        const baseAmount = Number(amount) || 100;
        const coverage = Number(insuranceCoverage) || 0;
        const amountDue = Math.max(0, baseAmount - coverage);

        const invoice = await Invoice.create({
            invoiceNumber,
            patient: patientId,
            doctor: doctorId || (req.user.role === "doctor" ? req.user._id : undefined),
            appointment: appointmentId || undefined,
            description: description || "Medical Consultation & Clinical Assessment",
            category: category || "Consultation",
            items: items || [{ description: "Clinical Consultation Fee", unitPrice: baseAmount, quantity: 1, amount: baseAmount }],
            amount: baseAmount,
            insuranceCoverage: coverage,
            amountDue,
            status: "pending",
            dueDate: dueDate || new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
            paymentMethod: paymentMethod || "Credit Card",
        });

        const populated = await Invoice.findById(invoice._id)
            .populate("patient", "name email phone")
            .populate("doctor", "name");

        res.status(201).json({
            success: true,
            message: "Clinical invoice generated",
            invoice: populated,
        });
    } catch (error) {
        next(error);
    }
};
