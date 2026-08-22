import express from "express";
import {
    createLabReport,
    getLabReports,
    getMyLabReports,
    getLabReportById,
    updateLabReport,
    deleteLabReport,
} from "../controllers/labReportController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", authorize("doctor", "admin"), createLabReport);
router.get("/my", getMyLabReports);
router.get("/", authorize("admin"), getLabReports);
router.get("/:id", getLabReportById);
router.put("/:id", authorize("doctor", "admin"), updateLabReport);
router.delete("/:id", authorize("admin"), deleteLabReport);

export default router;