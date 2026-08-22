import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
    {
        patient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        items: [
            {
                medicine: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Medicine",
                    required: true,
                },
                name: { type: String, required: true },
                price: { type: Number, required: true },
                quantity: { type: Number, required: true, min: 1, default: 1 },
                strength: { type: String },
            },
        ],
        subtotal: {
            type: Number,
            required: true,
        },
        shippingFee: {
            type: Number,
            default: 5.0,
        },
        totalAmount: {
            type: Number,
            required: true,
        },
        status: {
            type: String,
            enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
            default: "processing",
        },
        shippingAddress: {
            street: { type: String, required: true },
            city: { type: String, required: true },
            state: { type: String, default: "NY" },
            zipCode: { type: String, required: true },
            country: { type: String, default: "United States" },
        },
        prescriptionNote: {
            type: String,
            default: "",
        },
        paymentMethod: {
            type: String,
            enum: ["Credit Card", "Insurance", "PayPal", "Cash on Delivery"],
            default: "Credit Card",
        },
        paymentStatus: {
            type: String,
            enum: ["paid", "pending", "failed"],
            default: "pending",
        },
        transactionId: {
            type: String,
            unique: true,
            sparse: true,
        },
        cardLast4: {
            type: String,
            maxlength: 4,
        },
        paymentDate: {
            type: Date,
        },
        estimatedDeliveryDate: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
