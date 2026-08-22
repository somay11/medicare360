import express from "express";
import { createPaymentIntent, confirmPayment, getPaymentStatus } from "../controllers/paymentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/create-intent", createPaymentIntent);
router.post("/confirm", confirmPayment);
router.get("/status/:paymentIntentId", getPaymentStatus);

export default router;
