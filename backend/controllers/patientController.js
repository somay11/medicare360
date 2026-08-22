import User from "../models/User.js";
import Appointment from "../models/Appointment.js";
import MedicalRecord from "../models/MedicalRecord.js";
import LabReport from "../models/LabReport.js";

// @desc    Get all patients
// @route   GET /api/patients
// @access  Private (Admin/Doctor)
export const getPatients = async (req, res, next) => {
    try {
        const { search } = req.query;

        let query = { role: "patient" };

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
                { phone: { $regex: search, $options: "i" } },
            ];
        }

        const patients = await User.find(query).select(
            "name email phone avatar patientProfile isActive createdAt"
        );

        res.json({
            success: true,
            count: patients.length,
            patients,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single patient
// @route   GET /api/patients/:id
// @access  Private (Admin/Doctor)
export const getPatientById = async (req, res, next) => {
    try {
        const patient = await User.findOne({
            _id: req.params.id,
            role: "patient",
        }).select("name email phone avatar patientProfile isActive createdAt");

        if (!patient) {
            return res.status(404).json({
                success: false,
                message: "Patient not found",
            });
        }

        res.json({
            success: true,
            patient,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get patient's appointments
// @route   GET /api/patients/:id/appointments
// @access  Private (Admin/Doctor)
export const getPatientAppointments = async (req, res, next) => {
    try {
        const appointments = await Appointment.find({
            patient: req.params.id,
        })
            .populate("doctor", "name email phone avatar doctorProfile")
            .sort({ date: -1, time: -1 });

        res.json({
            success: true,
            count: appointments.length,
            appointments,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get patient's medical records
// @route   GET /api/patients/:id/records
// @access  Private (Admin/Doctor)
export const getPatientRecords = async (req, res, next) => {
    try {
        const records = await MedicalRecord.find({
            patient: req.params.id,
        })
            .populate("doctor", "name doctorProfile.specialization")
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

// @desc    Get patient's lab reports
// @route   GET /api/patients/:id/labs
// @access  Private (Admin/Doctor)
export const getPatientLabs = async (req, res, next) => {
    try {
        const labs = await LabReport.find({
            patient: req.params.id,
        })
            .populate("doctor", "name doctorProfile.specialization")
            .sort({ testDate: -1 });

        res.json({
            success: true,
            count: labs.length,
            labs,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get patient stats
// @route   GET /api/patients/:id/stats
// @access  Private (Admin/Doctor)
export const getPatientStats = async (req, res, next) => {
    try {
        const patientId = req.params.id;

        const totalAppointments = await Appointment.countDocuments({
            patient: patientId,
        });

        const completedAppointments = await Appointment.countDocuments({
            patient: patientId,
            status: "completed",
        });

        const upcomingAppointments = await Appointment.countDocuments({
            patient: patientId,
            status: { $in: ["pending", "confirmed"] },
            date: { $gte: new Date() },
        });

        const totalRecords = await MedicalRecord.countDocuments({
            patient: patientId,
        });

        const totalLabs = await LabReport.countDocuments({
            patient: patientId,
        });

        res.json({
            success: true,
            stats: {
                totalAppointments,
                completedAppointments,
                upcomingAppointments,
                totalRecords,
                totalLabs,
            },
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update patient profile
// @route   PUT /api/patients/:id
// @access  Private (Admin/Patient)
export const updatePatient = async (req, res, next) => {
    try {
        const patient = await User.findById(req.params.id);

        if (!patient || patient.role !== "patient") {
            return res.status(404).json({
                success: false,
                message: "Patient not found",
            });
        }

        // Only allow patient to update own profile or admin
        if (
            req.user.role !== "admin" &&
            req.user._id.toString() !== patient._id.toString()
        ) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to update this patient",
            });
        }

        patient.name = req.body.name || patient.name;
        patient.phone = req.body.phone || patient.phone;
        patient.avatar = req.body.avatar || patient.avatar;

        if (req.body.patientProfile) {
            patient.patientProfile = {
                ...patient.patientProfile,
                ...req.body.patientProfile,
            };
        }

        const updatedPatient = await patient.save();

        res.json({
            success: true,
            patient: updatedPatient,
        });
    } catch (error) {
        next(error);
    }
};