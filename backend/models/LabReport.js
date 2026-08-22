import mongoose from "mongoose";

const labReportSchema = new mongoose.Schema(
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
        testName: {
            type: String,
            required: [true, "Test name is required"],
            trim: true,
        },
        testCategory: {
            type: String,
            enum: [
                "blood",
                "urine",
                "imaging",
                "cardiac",
                "pathology",
                "other",
            ],
            default: "other",
        },
        testDate: {
            type: Date,
            required: [true, "Test date is required"],
        },
        resultDate: {
            type: Date,
        },
        results: [
            {
                parameter: String,
                value: String,
                unit: String,
                referenceRange: String,
                isAbnormal: Boolean,
            },
        ],
        summary: {
            type: String,
            trim: true,
        },
        status: {
            type: String,
            enum: ["pending", "in-progress", "completed", "cancelled"],
            default: "pending",
        },
        reportDocument: {
            type: String,
            default: "",
        },
        attachments: [
            {
                fileName: String,
                fileUrl: String,
                fileType: String,
                fileSize: Number,
                uploadedAt: {
                    type: Date,
                    default: Date.now,
                },
            },
        ],
        notes: {
            type: String,
            trim: true,
        },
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
labReportSchema.index({ patient: 1, testDate: -1 });
labReportSchema.index({ doctor: 1 });

const LabReport = mongoose.model("LabReport", labReportSchema);

export default LabReport;