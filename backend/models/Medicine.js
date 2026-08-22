import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Medicine name is required"],
            trim: true,
        },
        genericName: {
            type: String,
            required: [true, "Generic name is required"],
            trim: true,
        },
        category: {
            type: String,
            required: [true, "Category is required"],
            enum: [
                "Cardiology",
                "Antibiotics",
                "Pain Relief",
                "Diabetes",
                "Respiratory",
                "Gastrointestinal",
                "Vitamins & Supplements",
                "Dermatology",
                "Neurology",
            ],
        },
        dosageForm: {
            type: String,
            enum: ["Tablet", "Capsule", "Syrup", "Injection", "Ointment", "Inhaler", "Drops"],
            default: "Tablet",
        },
        strength: {
            type: String,
            required: [true, "Strength/Dosage is required (e.g. 500mg)"],
        },
        manufacturer: {
            type: String,
            required: [true, "Manufacturer is required"],
        },
        price: {
            type: Number,
            required: [true, "Price is required"],
            min: 0,
        },
        inStock: {
            type: Boolean,
            default: true,
        },
        stockCount: {
            type: Number,
            default: 100,
        },
        prescriptionRequired: {
            type: Boolean,
            default: false,
        },
        description: {
            type: String,
            default: "",
        },
        sideEffects: [{ type: String }],
        rating: {
            type: Number,
            default: 4.8,
            min: 1,
            max: 5,
        },
    },
    {
        timestamps: true,
    }
);

const Medicine = mongoose.model("Medicine", medicineSchema);
export default Medicine;
