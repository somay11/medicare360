import express from "express";
import { uploadFile, uploadMultipleFiles } from "../controllers/uploadController.js";
import { uploadSingle, uploadMultiple } from "../middleware/uploadMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

// Upload single file - field name "file" for prescription images/documents
router.post("/", uploadSingle, uploadFile);

// Upload multiple files - field name "files", max 5
router.post("/multiple", uploadMultiple, uploadMultipleFiles);

export default router;
