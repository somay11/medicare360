import express from "express";
import {
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
    getDashboardStats,
} from "../controllers/userController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.use(authorize("admin"));

router.get("/stats/dashboard", getDashboardStats);
router.get("/", getUsers);
router.get("/:id", getUserById);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;