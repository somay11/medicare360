import express from "express";
import {
    getPatients,
    getPatientById,
    getPatientAppointments,
    getPatientRecords,
    getPatientLabs,
    getPatientStats,
    updatePatient,
} from "../controllers/patientController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.use(authorize("admin", "doctor"));

router.get("/", getPatients);
router.get("/:id", getPatientById);
router.get("/:id/appointments", getPatientAppointments);
router.get("/:id/records", getPatientRecords);
router.get("/:id/labs", getPatientLabs);
router.get("/:id/stats", getPatientStats);
router.put("/:id", updatePatient);

export default router;