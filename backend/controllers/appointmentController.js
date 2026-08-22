import Appointment from "../models/Appointment.js";
import User from "../models/User.js";
import { sendAppointmentConfirmation, sendAppointmentReminder } from "../utils/sendEmail.js";
import { createNotification } from "../controllers/notificationController.js";

// @desc    Create a new appointment
// @route   POST /api/appointments
// @access  Private (Patient)
export const createAppointment = async (req, res, next) => {
    try {
        const { doctor, date, time, reason, type } = req.body;

        // Check if doctor exists
        const doctorUser = await User.findOne({ _id: doctor, role: "doctor" });
        if (!doctorUser) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found",
            });
        }

        // Check for conflicting appointment
        const appointmentDate = new Date(date);

        const conflicting = await Appointment.findOne({
            doctor,
            date: appointmentDate,
            time,
            status: { $in: ["pending", "confirmed"] },
        });

        if (conflicting) {
            return res.status(400).json({
                success: false,
                message: "This time slot is already booked",
            });
        }

        const appointment = await Appointment.create({
            patient: req.user._id,
            doctor,
            date: appointmentDate,
            time,
            reason,
            type: type || "in-person",
        });

        const populatedAppointment = await Appointment.findById(
            appointment._id
        )
            .populate("patient", "name email phone avatar")
            .populate("doctor", "name email phone avatar doctorProfile");

        // Send appointment confirmation email
        if (populatedAppointment.patient?.email) {
            sendAppointmentConfirmation(
                populatedAppointment.patient.email,
                populatedAppointment.patient.name,
                populatedAppointment
            ).catch((err) =>
                console.error("Failed to send appointment confirmation email:", err)
            );
        }

        // Create notification for patient
        if (populatedAppointment.patient?._id) {
            await createNotification({
                recipient: populatedAppointment.patient._id,
                title: "Appointment Confirmed",
                message: `Your appointment with ${populatedAppointment.doctor?.name || "your doctor"} on ${new Date(appointment.date).toLocaleDateString()} at ${appointment.time} has been confirmed.`,
                type: "appointment",
                link: "/appointments",
            });
        }

        res.status(201).json({
            success: true,
            appointment: populatedAppointment,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all appointments (admin)
// @route   GET /api/appointments
// @access  Private (Admin)
export const getAppointments = async (req, res, next) => {
    try {
        const { status, date } = req.query;

        let query = {};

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
            .populate("patient", "name email phone avatar")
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

// @desc    Get user's appointments
// @route   GET /api/appointments/my
// @access  Private
export const getMyAppointments = async (req, res, next) => {
    try {
        const { status } = req.query;

        let query = {};

        if (req.user.role === "patient") {
            query.patient = req.user._id;
        } else if (req.user.role === "doctor") {
            query.doctor = req.user._id;
        }

        if (status) {
            query.status = status;
        }

        const appointments = await Appointment.find(query)
            .populate("patient", "name email phone avatar patientProfile")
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

// @desc    Get single appointment
// @route   GET /api/appointments/:id
// @access  Private
export const getAppointmentById = async (req, res, next) => {
    try {
        const appointment = await Appointment.findById(req.params.id)
            .populate("patient", "name email phone avatar patientProfile")
            .populate("doctor", "name email phone avatar doctorProfile");

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found",
            });
        }

        // Check authorization
        if (
            req.user.role !== "admin" &&
            appointment.patient._id.toString() !== req.user._id.toString() &&
            appointment.doctor._id.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to view this appointment",
            });
        }

        res.json({
            success: true,
            appointment,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update appointment status
// @route   PUT /api/appointments/:id/status
// @access  Private (Doctor/Admin)
export const updateAppointmentStatus = async (req, res, next) => {
    try {
        const { status, notes } = req.body;

        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found",
            });
        }

        // Check authorization
        if (
            req.user.role !== "admin" &&
            appointment.doctor.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to update this appointment",
            });
        }

        appointment.status = status || appointment.status;
        if (notes) {
            appointment.notes = notes;
        }

        const updatedAppointment = await appointment.save();
        const populatedUpdate = await Appointment.findById(updatedAppointment._id)
            .populate("patient", "name email phone avatar")
            .populate("doctor", "name email phone avatar doctorProfile");

        // Send reminder email if confirmed
        if (status === "confirmed" && populatedUpdate.patient?.email) {
            sendAppointmentReminder(
                populatedUpdate.patient.email,
                populatedUpdate.patient.name,
                populatedUpdate
            ).catch((err) =>
                console.error("Failed to send appointment reminder email:", err)
            );
        }

        // Create notification for status update
        if (populatedUpdate.patient?._id) {
            await createNotification({
                recipient: populatedUpdate.patient._id,
                title: `Appointment ${status}`,
                message: `Your appointment with ${populatedUpdate.doctor?.name || "your doctor"} on ${new Date(updatedAppointment.date).toLocaleDateString()} at ${updatedAppointment.time} has been ${status}.`,
                type: "appointment",
                link: "/appointments",
            });
        }

        res.json({
            success: true,
            appointment: populatedUpdate,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Cancel appointment
// @route   PUT /api/appointments/:id/cancel
// @access  Private
export const cancelAppointment = async (req, res, next) => {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found",
            });
        }

        // Check authorization
        if (
            req.user.role !== "admin" &&
            appointment.patient.toString() !== req.user._id.toString() &&
            appointment.doctor.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to cancel this appointment",
            });
        }

        if (appointment.status === "completed") {
            return res.status(400).json({
                success: false,
                message: "Cannot cancel a completed appointment",
            });
        }

        appointment.status = "cancelled";
        await appointment.save();

        res.json({
            success: true,
            message: "Appointment cancelled successfully",
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update appointment payment
// @route   PUT /api/appointments/:id/payment
// @access  Private (Admin)
export const updatePayment = async (req, res, next) => {
    try {
        const { feePaid, paymentStatus } = req.body;

        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found",
            });
        }

        appointment.feePaid = feePaid || appointment.feePaid;
        appointment.paymentStatus = paymentStatus || appointment.paymentStatus;

        const updatedAppointment = await appointment.save();

        res.json({
            success: true,
            appointment: updatedAppointment,
        });
    } catch (error) {
        next(error);
    }
};