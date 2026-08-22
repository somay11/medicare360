import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
    {
        patient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "Patient is required"],
        },
        doctor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "Doctor is required"],
        },
        date: {
            type: Date,
            required: [true, "Appointment date is required"],
        },
        time: {
            type: String,
            required: [true, "Appointment time is required"],
        },
        reason: {
            type: String,
            required: [true, "Reason for visit is required"],
            trim: true,
            maxlength: [500, "Reason cannot exceed 500 characters"],
        },
        status: {
            type: String,
            enum: ["pending", "confirmed", "completed", "cancelled", "no-show"],
            default: "pending",
        },
        type: {
            type: String,
            enum: ["in-person", "video", "phone"],
            default: "in-person",
        },
        notes: {
            type: String,
            maxlength: [1000, "Notes cannot exceed 1000 characters"],
        },
        feePaid: {
            type: Number,
            default: 0,
        },
        paymentStatus: {
            type: String,
            enum: ["unpaid", "paid", "refunded"],
            default: "unpaid",
        },
    },
    {
        timestamps: true,
    }
);

// Index for efficient querying
appointmentSchema.index({ patient: 1, date: -1 });
appointmentSchema.index({ doctor: 1, date: -1 });
appointmentSchema.index({ status: 1 });

const Appointment = mongoose.model("Appointment", appointmentSchema);

export default Appointment;