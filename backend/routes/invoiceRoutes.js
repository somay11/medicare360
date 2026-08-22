import express from "express";
import {
    getInvoices,
    getInvoiceById,
    payInvoice,
    createInvoice,
    createInvoicePaymentIntent,
} from "../controllers/invoiceController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getInvoices);
router.get("/:id", protect, getInvoiceById);
router.post("/:id/create-payment-intent", protect, createInvoicePaymentIntent);
router.post("/:id/pay", protect, payInvoice);
router.post("/", protect, authorize("doctor", "admin"), createInvoice);

export default router;
