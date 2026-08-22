import express from "express";
import {
    getMedicines,
    getMedicineById,
    createMedicine,
    createOrder,
    getMyOrders,
    createPaymentIntent,
} from "../controllers/pharmacyController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/medicines", getMedicines);
router.get("/medicines/:id", getMedicineById);
router.post("/medicines", protect, authorize("admin"), createMedicine);

router.post("/payments/create-intent", protect, createPaymentIntent);
router.post("/orders", protect, createOrder);
router.get("/orders/my", protect, getMyOrders);

export default router;
