import User from "../models/User.js";
import Appointment from "../models/Appointment.js";
import MedicalRecord from "../models/MedicalRecord.js";
import LabReport from "../models/LabReport.js";

// @desc    Get all users
// @route   GET /api/users
// @access  Private (Admin)
export const getUsers = async (req, res, next) => {
    try {
        const { role, search } = req.query;

        let query = {};

        if (role) {
            query.role = role;
        }

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
            ];
        }

        const users = await User.find(query).select(
            "name email role phone avatar isActive createdAt"
        );

        res.json({
            success: true,
            count: users.length,
            users,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single user
// @route   GET /api/users/:id
// @access  Private (Admin)
export const getUserById = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        res.json({
            success: true,
            user,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update user
// @route   PUT /api/users/:id
// @access  Private (Admin)
export const updateUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;
        user.phone = req.body.phone || user.phone;
        user.role = req.body.role || user.role;
        user.isActive =
            req.body.isActive !== undefined ? req.body.isActive : user.isActive;

        if (req.body.patientProfile) {
            user.patientProfile = {
                ...user.patientProfile,
                ...req.body.patientProfile,
            };
        }

        if (req.body.doctorProfile) {
            user.doctorProfile = {
                ...user.doctorProfile,
                ...req.body.doctorProfile,
            };
        }

        const updatedUser = await user.save();

        res.json({
            success: true,
            user: updatedUser,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private (Admin)
export const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        // Prevent admin from deleting themselves
        if (user._id.toString() === req.user._id.toString()) {
            return res.status(400).json({
                success: false,
                message: "Cannot delete your own account",
            });
        }

        await user.deleteOne();

        res.json({
            success: true,
            message: "User deleted successfully",
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get admin dashboard stats
// @route   GET /api/users/stats/dashboard
// @access  Private (Admin)
export const getDashboardStats = async (req, res, next) => {
    try {
        const totalPatients = await User.countDocuments({ role: "patient" });
        const totalDoctors = await User.countDocuments({ role: "doctor" });
        const totalAppointments = await Appointment.countDocuments();
        const totalRecords = await MedicalRecord.countDocuments();
        const totalLabs = await LabReport.countDocuments();

        // Appointments by status
        const pendingAppointments = await Appointment.countDocuments({
            status: "pending",
        });
        const confirmedAppointments = await Appointment.countDocuments({
            status: "confirmed",
        });
        const completedAppointments = await Appointment.countDocuments({
            status: "completed",
        });
        const cancelledAppointments = await Appointment.countDocuments({
            status: "cancelled",
        });

        // Today's appointments
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const todayAppointments = await Appointment.countDocuments({
            date: { $gte: today, $lt: tomorrow },
        });

        // Recent appointments
        const recentAppointments = await Appointment.find()
            .populate("patient", "name avatar")
            .populate("doctor", "name doctorProfile.specialization")
            .sort({ createdAt: -1 })
            .limit(5);

        // Recent users
        const recentUsers = await User.find()
            .select("name email role avatar createdAt")
            .sort({ createdAt: -1 })
            .limit(5);

        res.json({
            success: true,
            stats: {
                totalPatients,
                totalDoctors,
                totalAppointments,
                totalRecords,
                totalLabs,
                pendingAppointments,
                confirmedAppointments,
                completedAppointments,
                cancelledAppointments,
                todayAppointments,
            },
            recentAppointments,
            recentUsers,
        });
    } catch (error) {
        next(error);
    }
};