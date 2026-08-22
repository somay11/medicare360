import User from "../models/User.js";
import Appointment from "../models/Appointment.js";
import MedicalRecord from "../models/MedicalRecord.js";

// @desc    Get all doctors
// @route   GET /api/doctors
// @access  Public
export const getDoctors = async (req, res, next) => {
    try {
        const { specialization, search } = req.query;

        let query = { role: "doctor", isActive: true };

        if (specialization) {
            query["doctorProfile.specialization"] = specialization;
        }

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: "i" } },
                { "doctorProfile.specialization": { $regex: search, $options: "i" } },
            ];
        }

        const doctors = await User.find(query).select(
            "name email phone avatar doctorProfile"
        );

        res.json({
            success: true,
            count: doctors.length,
            doctors,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single doctor
// @route   GET /api/doctors/:id
// @access  Public
export const getDoctorById = async (req, res, next) => {
    try {
        const doctor = await User.findOne({
            _id: req.params.id,
            role: "doctor",
        }).select("name email phone avatar doctorProfile");

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found",
            });
        }

        res.json({
            success: true,
            doctor,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get doctor's appointments
// @route   GET /api/doctors/:id/appointments
// @access  Private (Doctor/Admin)
export const getDoctorAppointments = async (req, res, next) => {
    try {
        const { status, date } = req.query;

        let query = { doctor: req.params.id };

        if (status) {
            query.status = status;
        }

        if (date) {
            const startOfDay = new Date(date);
            startOfDay.setHours(0, 0, 0, 0);
            const endOfDay = new Date(date);
            endOfDay.setHours(23, 59, 59, 999);
            query.date = { $gte: startOfDay, $lte: endOfDay };
        }

        const appointments = await Appointment.find(query)
            .populate("patient", "name email phone avatar patientProfile")
            .sort({ date: 1, time: 1 });

        res.json({
            success: true,
            count: appointments.length,
            appointments,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get doctor's patients
// @route   GET /api/doctors/:id/patients
// @access  Private (Doctor/Admin)
export const getDoctorPatients = async (req, res, next) => {
    try {
        // Get unique patients from appointments
        const appointments = await Appointment.find({
            doctor: req.params.id,
            status: { $in: ["confirmed", "completed"] },
        }).distinct("patient");

        const patients = await User.find({
            _id: { $in: appointments },
            role: "patient",
        }).select("name email phone avatar patientProfile");

        res.json({
            success: true,
            count: patients.length,
            patients,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get doctor's stats
// @route   GET /api/doctors/:id/stats
// @access  Private (Doctor/Admin)
export const getDoctorStats = async (req, res, next) => {
    try {
        const doctorId = req.params.id;

        const totalAppointments = await Appointment.countDocuments({
            doctor: doctorId,
        });

        const completedAppointments = await Appointment.countDocuments({
            doctor: doctorId,
            status: "completed",
        });

        const pendingAppointments = await Appointment.countDocuments({
            doctor: doctorId,
            status: "pending",
        });

        const totalPatients = await Appointment.find({
            doctor: doctorId,
            status: { $in: ["confirmed", "completed"] },
        }).distinct("patient");

        const totalRecords = await MedicalRecord.countDocuments({
            doctor: doctorId,
        });

        // Today's appointments
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const todayAppointments = await Appointment.countDocuments({
            doctor: doctorId,
            date: { $gte: today, $lt: tomorrow },
        });

        res.json({
            success: true,
            stats: {
                totalAppointments,
                completedAppointments,
                pendingAppointments,
                totalPatients: totalPatients.length,
                totalRecords,
                todayAppointments,
            },
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update doctor profile
// @route   PUT /api/doctors/:id
// @access  Private (Doctor/Admin)
export const updateDoctor = async (req, res, next) => {
    try {
        const doctor = await User.findById(req.params.id);

        if (!doctor || doctor.role !== "doctor") {
            return res.status(404).json({
                success: false,
                message: "Doctor not found",
            });
        }

        // Only allow doctor to update own profile or admin
        if (
            req.user.role !== "admin" &&
            req.user._id.toString() !== doctor._id.toString()
        ) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to update this doctor",
            });
        }

        doctor.name = req.body.name || doctor.name;
        doctor.phone = req.body.phone || doctor.phone;
        doctor.avatar = req.body.avatar || doctor.avatar;

        if (req.body.doctorProfile) {
            doctor.doctorProfile = {
                ...doctor.doctorProfile,
                ...req.body.doctorProfile,
            };
        }

        const updatedDoctor = await doctor.save();

        res.json({
            success: true,
            doctor: updatedDoctor,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all specializations
// @route   GET /api/doctors/specializations
// @access  Public
export const getSpecializations = async (req, res, next) => {
    try {
        const doctors = await User.find({ role: "doctor", isActive: true }).select(
            "doctorProfile.specialization"
        );

        const specializations = [
            ...new Set(
                doctors
                    .map((d) => d.doctorProfile?.specialization)
                    .filter(Boolean)
            ),
        ];

        res.json({
            success: true,
            specializations,
        });
    } catch (error) {
        next(error);
    }
};