import Medicine from "../models/Medicine.js";
import Order from "../models/Order.js";
import { getStripe } from "../utils/stripe.js";

// @desc    Get all medicines with search, category & stock filters
// @route   GET /api/pharmacy/medicines
// @access  Public
export const getMedicines = async (req, res, next) => {
    try {
        const { search, category, prescriptionRequired, inStock } = req.query;
        const query = {};

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: "i" } },
                { genericName: { $regex: search, $options: "i" } },
                { manufacturer: { $regex: search, $options: "i" } },
            ];
        }

        if (category) {
            query.category = category;
        }

        if (prescriptionRequired !== undefined) {
            query.prescriptionRequired = prescriptionRequired === "true";
        }

        if (inStock !== undefined) {
            query.inStock = inStock === "true";
        }

        const medicines = await Medicine.find(query).sort({ rating: -1, name: 1 });

        res.json({
            success: true,
            count: medicines.length,
            medicines,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single medicine details
// @route   GET /api/pharmacy/medicines/:id
// @access  Public
export const getMedicineById = async (req, res, next) => {
    try {
        const medicine = await Medicine.findById(req.params.id);
        if (!medicine) {
            res.status(404);
            throw new Error("Medicine not found in catalog");
        }
        res.json({ success: true, medicine });
    } catch (error) {
        next(error);
    }
};

// @desc    Create / Add a new medicine (Admin / Pharmacist only)
// @route   POST /api/pharmacy/medicines
// @access  Private/Admin
export const createMedicine = async (req, res, next) => {
    try {
        const medicine = await Medicine.create(req.body);
        res.status(201).json({
            success: true,
            message: "Medicine added to pharmacy inventory",
            medicine,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Place a new pharmacy medication order
// @route   POST /api/pharmacy/orders
// @access  Private (Patient/Admin)
export const createOrder = async (req, res, next) => {
    try {
        const { items, shippingAddress, paymentMethod, prescriptionNote } = req.body;

        if (!items || items.length === 0) {
            res.status(400);
            throw new Error("No order items provided");
        }

        let subtotal = 0;
        const processedItems = [];

        for (const item of items) {
            const med = await Medicine.findById(item.medicineId);
            if (!med) {
                res.status(404);
                throw new Error(`Medicine not found: ${item.medicineId}`);
            }
            const quantity = Number(item.quantity) || 1;
            const price = med.price;
            subtotal += price * quantity;
            processedItems.push({
                medicine: med._id,
                name: med.name,
                price: med.price,
                strength: med.strength,
                quantity,
            });
        }

        const shippingFee = subtotal > 50 ? 0 : 5.99;
        const totalAmount = Number((subtotal + shippingFee).toFixed(2));

        const estimatedDelivery = new Date();
        estimatedDelivery.setDate(estimatedDelivery.getDate() + 3);

        const order = await Order.create({
            patient: req.user._id,
            items: processedItems,
            subtotal,
            shippingFee,
            totalAmount,
            shippingAddress: shippingAddress || {
                street: "123 Medical Park Ave",
                city: "New York",
                state: "NY",
                zipCode: "10001",
            },
            paymentMethod: paymentMethod || "Credit Card",
            paymentStatus: req.body.paymentStatus || "pending",
            transactionId: req.body.transactionId,
            cardLast4: req.body.cardLast4,
            paymentDate: req.body.paymentStatus === "paid" ? new Date() : undefined,
            prescriptionNote: prescriptionNote || "",
            estimatedDeliveryDate: estimatedDelivery,
        });

        const populatedOrder = await Order.findById(order._id).populate("patient", "name email phone");

        res.status(201).json({
            success: true,
            message: "Pharmacy order placed successfully!",
            order: populatedOrder,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create payment intent for pharmacy order
// @route   POST /api/pharmacy/payments/create-intent
// @access  Private
export const createPaymentIntent = async (req, res, next) => {
    try {
        const { amount, items } = req.body;

        if (!amount || amount <= 0) {
            res.status(400);
            throw new Error("Invalid payment amount");
        }

        if (!items || !Array.isArray(items) || items.length === 0) {
            res.status(400);
            throw new Error("Order items are required");
        }

        // Validate items exist and have sufficient stock
        for (const item of items) {
            const medicine = await Medicine.findById(item.medicineId);
            if (!medicine) {
                res.status(404);
                throw new Error(`Medicine not found: ${item.medicineId}`);
            }
            if (medicine.stock < item.quantity) {
                res.status(400);
                throw new Error(`Insufficient stock for ${medicine.name}`);
            }
        }

        try {
            const stripe = getStripe();
            const paymentIntent = await stripe.paymentIntents.create({
                amount: Math.round(amount * 100),
                currency: "usd",
                metadata: {
                    userId: req.user._id.toString(),
                    type: "pharmacy_order",
                    itemCount: String(items.length),
                },
            });

            res.status(200).json({
                success: true,
                paymentIntent: {
                    id: paymentIntent.id,
                    amount: paymentIntent.amount / 100,
                    currency: paymentIntent.currency,
                    status: paymentIntent.status,
                },
                clientSecret: paymentIntent.client_secret,
            });
        } catch (stripeError) {
            console.error("Stripe error:", stripeError.message);
            // Fallback to simulated payment intent if Stripe not configured
            const paymentIntent = {
                id: `pi_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`,
                amount: Math.round(amount * 100),
                currency: "usd",
                status: "requires_payment_method",
                created: new Date(),
            };

            res.status(200).json({
                success: true,
                paymentIntent,
                clientSecret: `pi_${Date.now()}_secret_${Math.random().toString(36).substring(2, 15)}`,
                fallback: true,
            });
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Get current user's pharmacy orders
// @route   GET /api/pharmacy/orders/my
// @access  Private
export const getMyOrders = async (req, res, next) => {
    try {
        const query = req.user.role === "admin" ? {} : { patient: req.user._id };
        const orders = await Order.find(query)
            .populate("patient", "name email phone")
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: orders.length,
            orders,
        });
    } catch (error) {
        next(error);
    }
};
