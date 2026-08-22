import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema(
    {
        invoiceNumber: {
            type: String,
            required: true,
            unique: true,
        },
        patient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        doctor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
        appointment: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Appointment",
        },
        description: {
            type: String,
            required: true,
        },
        category: {
            type: String,
            enum: ["Consultation", "Diagnostic Lab", "Prescription Pharmacy", "Emergency Care", "Inpatient Services"],
            default: "Consultation",
        },
        items: [
            {
                description: { type: String, required: true },
                unitPrice: { type: Number, required: true },
                quantity: { type: Number, default: 1 },
                amount: { type: Number, required: true },
            },
        ],
        amount: {
            type: Number,
            required: true,
        },
        tax: {
            type: Number,
            default: 0,
        },
        insuranceCoverage: {
            type: Number,
            default: 0,
        },
        amountDue: {
            type: Number,
            required: true,
        },
        status: {
            type: String,
            enum: ["paid", "pending", "overdue", "cancelled"],
            default: "pending",
        },
        dueDate: {
            type: Date,
            required: true,
        },
        paidAt: {
            type: Date,
        },
        paymentMethod: {
            type: String,
            enum: ["Credit Card", "Health Insurance", "Bank Wire", "Cash"],
            default: "Credit Card",
        },
    },
    {
        timestamps: true,
    }
);

const Invoice = mongoose.model("Invoice", invoiceSchema);
export default Invoice;
