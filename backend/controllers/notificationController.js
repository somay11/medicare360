import Notification from "../models/Notification.js";

// @desc    Get notifications for current user
// @route   GET /api/notifications
// @access  Private
export const getMyNotifications = async (req, res, next) => {
    try {
        const { unread, limit } = req.query;

        let query = { recipient: req.user._id };
        if (unread === "true") {
            query.read = false;
        }

        let notifications = await Notification.find(query).sort({ createdAt: -1 });

        if (limit) {
            notifications = notifications.slice(0, Number(limit));
        }

        const unreadCount = await Notification.countDocuments({
            recipient: req.user._id,
            read: false,
        });

        res.json({
            success: true,
            count: notifications.length,
            unreadCount,
            notifications,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Mark notification as read
// @route   PUT /api/notifications/:id/read
// @access  Private
export const markAsRead = async (req, res, next) => {
    try {
        const notification = await Notification.findOne({
            _id: req.params.id,
            recipient: req.user._id,
        });

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found",
            });
        }

        notification.read = true;
        await notification.save();

        res.json({
            success: true,
            notification,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Mark all notifications as read
// @route   PUT /api/notifications/read-all
// @access  Private
export const markAllAsRead = async (req, res, next) => {
    try {
        await Notification.updateMany(
            { recipient: req.user._id, read: false },
            { read: true }
        );

        res.json({
            success: true,
            message: "All notifications marked as read",
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a notification
// @route   DELETE /api/notifications/:id
// @access  Private
export const deleteNotification = async (req, res, next) => {
    try {
        const notification = await Notification.findOne({
            _id: req.params.id,
            recipient: req.user._id,
        });

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found",
            });
        }

        await notification.deleteOne();

        res.json({
            success: true,
            message: "Notification deleted successfully",
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Helper to create a notification (used internally by other controllers)
export const createNotification = async ({
    recipient,
    title,
    message,
    type = "system",
    link = "/dashboard",
}) => {
    try {
        const notification = await Notification.create({
            recipient,
            title,
            message,
            type,
            link,
        });
        return notification;
    } catch (error) {
        console.error("Failed to create notification:", error);
        return null;
    }
};
