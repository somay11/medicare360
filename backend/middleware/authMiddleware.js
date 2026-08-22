import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Protect routes - verify JWT token
export const protect = async (req, res, next) => {
    let token;
    let decoded = null;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        try {
            token = req.headers.authorization.split(" ")[1];
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (error) {
            console.error("Token verification failed:", error);
        }
    }

    if (!decoded) {
        return res.status(401).json({
            success: false,
            message: "Not authorized, no valid token",
        });
    }

    try {
        req.user = await User.findById(decoded.id).select("-password");

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "User not found",
            });
        }

        if (!req.user.isActive) {
            return res.status(401).json({
                success: false,
                message: "Account is deactivated",
            });
        }

        next();
    } catch (error) {
        console.error(error);
        return res.status(401).json({
            success: false,
            message: "Not authorized, token failed",
        });
    }
};

// Authorize specific roles
export const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Role ${req.user.role} is not authorized to access this route`,
            });
        }
        next();
    };
};