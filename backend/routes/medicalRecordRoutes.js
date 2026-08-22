import express from "express";
import {
    createMedicalRecord,
    getMedicalRecords,
    getMyMedicalRecords,
    getMedicalRecordById,
    updateMedicalRecord,
    deleteMedicalRecord,
} from "../controllers/medicalRecordController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", authorize("doctor", "admin"), createMedicalRecord);
router.get("/my", getMyMedicalRecords);
router.get("/", authorize("admin"), getMedicalRecords);
router.get("/:id", getMedicalRecordById);
router.put("/:id", authorize("doctor", "admin"), updateMedicalRecord);
router.delete("/:id", authorize("admin"), deleteMedicalRecord);

export default router;