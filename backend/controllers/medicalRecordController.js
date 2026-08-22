import MedicalRecord from "../models/MedicalRecord.js";
import Appointment from "../models/Appointment.js";
import User from "../models/User.js";

// @desc    Create a medical record
// @route   POST /api/records
// @access  Private (Doctor/Admin)
export const createMedicalRecord = async (req, res, next) => {
    try {
        const {
            patient,
            appointment,
            diagnosis,
            symptoms,
            treatmentPlan,
            notes,
            vitals,
            prescriptions,
            labTests,
            isConfidential,
        } = req.body;

        // Check if patient exists
        const patientUser = await User.findOne({ _id: patient, role: "patient" });
        if (!patientUser) {
            return res.status(404).json({
                success: false,
                message: "Patient not found",
            });
        }

        // If appointment provided, verify it belongs to this patient
        if (appointment) {
            const appt = await Appointment.findById(appointment);
            if (!appt || appt.patient.toString() !== patient) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid appointment for this patient",
                });
            }
        }

        const record = await MedicalRecord.create({
            patient,
            doctor: req.user._id,
            appointment,
            diagnosis,
            symptoms,
            treatmentPlan,
            notes,
            vitals,
            prescriptions,
            labTests,
            isConfidential,
            attachments: req.body.attachments || [],
        });

        const populatedRecord = await MedicalRecord.findById(record._id)
            .populate("patient", "name email phone avatar patientProfile")
            .populate("doctor", "name email phone avatar doctorProfile");

        res.status(201).json({
            success: true,
            record: populatedRecord,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all medical records (admin)
// @route   GET /api/records
// @access  Private (Admin)
export const getMedicalRecords = async (req, res, next) => {
    try {
        const records = await MedicalRecord.find()
            .populate("patient", "name email phone avatar")
            .populate("doctor", "name email phone avatar doctorProfile")
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: records.length,
            records,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get my medical records
// @route   GET /api/records/my
// @access  Private
export const getMyMedicalRecords = async (req, res, next) => {
    try {
        let query = {};

        if (req.user.role === "patient") {
            query.patient = req.user._id;
        } else if (req.user.role === "doctor") {
            query.doctor = req.user._id;
        }

        const records = await MedicalRecord.find(query)
            .populate("patient", "name email phone avatar patientProfile")
            .populate("doctor", "name email phone avatar doctorProfile")
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: records.length,
            records,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single medical record
// @route   GET /api/records/:id
// @access  Private
export const getMedicalRecordById = async (req, res, next) => {
    try {
        const record = await MedicalRecord.findById(req.params.id)
            .populate("patient", "name email phone avatar patientProfile")
            .populate("doctor", "name email phone avatar doctorProfile");

        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Medical record not found",
            });
        }

        // Check authorization
        if (
            req.user.role !== "admin" &&
            record.patient._id.toString() !== req.user._id.toString() &&
            record.doctor._id.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to view this record",
            });
        }

        res.json({
            success: true,
            record,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update medical record
// @route   PUT /api/records/:id
// @access  Private (Doctor/Admin)
export const updateMedicalRecord = async (req, res, next) => {
    try {
        const record = await MedicalRecord.findById(req.params.id);

        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Medical record not found",
            });
        }

        // Check authorization
        if (
            req.user.role !== "admin" &&
            record.doctor.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to update this record",
            });
        }

        const {
            diagnosis,
            symptoms,
            treatmentPlan,
            notes,
            vitals,
            prescriptions,
            labTests,
            isConfidential,
        } = req.body;

        record.diagnosis = diagnosis || record.diagnosis;
        record.symptoms = symptoms || record.symptoms;
        record.treatmentPlan = treatmentPlan || record.treatmentPlan;
        record.notes = notes || record.notes;
        record.vitals = vitals || record.vitals;
        record.prescriptions = prescriptions || record.prescriptions;
        record.labTests = labTests || record.labTests;
        record.isConfidential =
            isConfidential !== undefined ? isConfidential : record.isConfidential;
        record.attachments = req.body.attachments || record.attachments;

        const updatedRecord = await record.save();

        res.json({
            success: true,
            record: updatedRecord,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete medical record
// @route   DELETE /api/records/:id
// @access  Private (Admin)
export const deleteMedicalRecord = async (req, res, next) => {
    try {
        const record = await MedicalRecord.findById(req.params.id);

        if (!record) {
            return res.status(404).json({
                success: false,
                message: "Medical record not found",
            });
        }

        await record.deleteOne();

        res.json({
            success: true,
            message: "Medical record deleted successfully",
        });
    } catch (error) {
        next(error);
    }
};