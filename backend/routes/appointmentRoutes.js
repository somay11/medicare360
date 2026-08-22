import express from "express";
import {
    createAppointment,
    getAppointments,
    getMyAppointments,
    getAppointmentById,
    updateAppointmentStatus,
    cancelAppointment,
    updatePayment,
} from "../controllers/appointmentController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", authorize("patient"), createAppointment);
router.get("/my", getMyAppointments);
router.get("/", authorize("admin"), getAppointments);
router.get("/:id", getAppointmentById);
router.put("/:id/status", authorize("doctor", "admin"), updateAppointmentStatus);
router.put("/:id/cancel", cancelAppointment);
router.put("/:id/payment", authorize("admin"), updatePayment);

export default router;