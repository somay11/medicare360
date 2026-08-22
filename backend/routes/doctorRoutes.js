import express from "express";
import {
    getDoctors,
    getDoctorById,
    getDoctorAppointments,
    getDoctorPatients,
    getDoctorStats,
    updateDoctor,
    getSpecializations,
} from "../controllers/doctorController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getDoctors);
router.get("/specializations", getSpecializations);
router.get("/:id", getDoctorById);

// Protected routes
router.get("/:id/appointments", protect, authorize("doctor", "admin"), getDoctorAppointments);
router.get("/:id/patients", protect, authorize("doctor", "admin"), getDoctorPatients);
router.get("/:id/stats", protect, authorize("doctor", "admin"), getDoctorStats);
router.put("/:id", protect, authorize("doctor", "admin"), updateDoctor);

export default router;