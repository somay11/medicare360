import mongoose from "mongoose";

const prescriptionItemSchema = new mongoose.Schema({
    medicineName: {
        type: String,
        required: true,
        trim: true,
    },
    dosage: {
        type: String,
        required: true,
    },
    frequency: {
        type: String,
        required: true,
    },
    duration: {
        type: String,
        required: true,
    },
    instructions: String,
});

const medicalRecordSchema = new mongoose.Schema(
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
        appointment: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Appointment",
        },
        diagnosis: {
            type: String,
            required: [true, "Diagnosis is required"],
            trim: true,
        },
        symptoms: {
            type: String,
            trim: true,
        },
        treatmentPlan: {
            type: String,
            trim: true,
        },
        notes: {
            type: String,
            trim: true,
        },
        vitals: {
            temperature: Number,
            bloodPressure: String,
            heartRate: Number,
            weight: Number,
            height: Number,
            oxygenSaturation: Number,
        },
        prescriptions: [prescriptionItemSchema],
        labTests: [
            {
                testName: String,
                testDate: Date,
                result: String,
                resultDocument: String,
                isAbnormal: Boolean,
            },
        ],
        attachments: [
            {
                fileName: String,
                fileUrl: String,
                fileType: String,
                uploadedAt: {
                    type: Date,
                    default: Date.now,
                },
            },
        ],
        isConfidential: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

// Index for efficient querying
medicalRecordSchema.index({ patient: 1, createdAt: -1 });
medicalRecordSchema.index({ doctor: 1 });

const MedicalRecord = mongoose.model("MedicalRecord", medicalRecordSchema);

export default MedicalRecord;