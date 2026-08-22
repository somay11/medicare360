import { useState, useEffect } from "react";
import {
    Bell,
    Check,
    Calendar,
    FlaskConical,
    FileText,
    HeartPulse,
    Trash2,
    X,
    Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { notificationAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const initialNotifications = [
    {
        id: 1,
        title: "Appointment Reminder",
        message: "You have an upcoming consultation with Dr. Sarah Johnson tomorrow at 10:00 AM.",
        time: "10 mins ago",
        type: "appointment",
        link: "/appointments",
        unread: true,
    },
    {
        id: 2,
        title: "Lab Results Ready",
        message: "Your Complete Blood Count (CBC) report is finalized and ready for review.",
        time: "2 hours ago",
        type: "lab",
        link: "/labs",
        unread: true,
    },
    {
        id: 3,
        title: "Prescription Refill Update",
        message: "Dr. James Wilson updated your treatment plan with new prescription details.",
        time: "1 day ago",
        type: "record",
        link: "/records",
        unread: false,
    },
    {
        id: 4,
        title: "Health Tip of the Day",
        message: "Staying hydrated boosts cognitive health and cardiovascular circulation.",
        time: "2 days ago",
        type: "tip",
        link: "/dashboard",
        unread: false,
    },
];

const NotificationCenter = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const { isAuthenticated } = useAuth();

    const unreadCount = notifications.filter((n) => !n.read).length;

    const fetchNotifications = async () => {
        if (!isAuthenticated) {
            setLoading(false);
            return;
        }
        try {
            const { data } = await notificationAPI.getMy({ limit: 20 });
            setNotifications(data.notifications || []);
        } catch (error) {
            console.error("Failed to fetch notifications:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotifications();
    }, [isAuthenticated]);

    const markAllRead = async () => {
        try {
            await notificationAPI.markAllAsRead();
            setNotifications(notifications.map((n) => ({ ...n, read: true })));
            toast.success("All notifications marked as read");
        } catch (error) {
            console.error("Failed to mark all as read:", error);
        }
    };

    const markAsRead = async (id) => {
        try {
            await notificationAPI.markAsRead(id);
            setNotifications(
                notifications.map((n) => (n._id === id ? { ...n, read: true } : n))
            );
        } catch (error) {
            console.error("Failed to mark as read:", error);
        }
    };

    const clearAll = async () => {
        try {
            await Promise.all(
                notifications.map((n) => notificationAPI.delete(n._id))
            );
            setNotifications([]);
            toast.success("All notifications cleared");
        } catch (error) {
            console.error("Failed to clear notifications:", error);
        }
    };

    const deleteNotification = async (e, id) => {
        e.preventDefault();
        e.stopPropagation();
        try {
            await notificationAPI.delete(id);
            setNotifications(notifications.filter((n) => n._id !== id));
        } catch (error) {
            console.error("Failed to delete notification:", error);
        }
    };

    const getIcon = (type) => {
        switch (type) {
            case "appointment":
                return <Calendar className="h-4 w-4 text-primary-600" />;
            case "lab":
                return <FlaskConical className="h-4 w-4 text-emerald-600" />;
            case "record":
                return <FileText className="h-4 w-4 text-indigo-600" />;
            default:
                return <HeartPulse className="h-4 w-4 text-rose-500" />;
        }
    };

    const formatTime = (dateStr) => {
        const date = new Date(dateStr);
        const now = new Date();
        const diff = now - date;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);
        if (minutes < 1) return "Just now";
        if (minutes < 60) return `${minutes} min ago`;
        if (hours < 24) return `${hours} hr ago`;
        if (days < 7) return `${days} day${days > 1 ? "s" : ""} ago`;
        return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    };

    return (
        <div className="relative">
            {/* Bell Trigger */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors focus:outline-none"
                title="Notifications"
            >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow-sm ring-2 ring-white animate-pulse">
                        {unreadCount}
                    </span>
                )}
            </button>

            {/* Dropdown Panel */}
            {isOpen && (
                <>
                    {/* Backdrop click dismiss */}
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsOpen(false)}
                    />

                    <div className="absolute left-1/2 -translate-x-1/2 right-auto mt-3 w-[calc(100vw-2rem)] max-w-sm bg-white rounded-3xl shadow-2xl border border-slate-100 z-50 overflow-hidden animate-slide-up">
                        {/* Header */}
                        <div className="p-4 bg-slate-50/80 border-b border-slate-100 flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <h3 className="font-bold text-sm text-slate-800">
                                    Notifications
                                </h3>
                                {unreadCount > 0 && (
                                    <span className="badge badge-blue text-[10px]">
                                        {unreadCount} new
                                    </span>
                                )}
                            </div>
                            <div className="flex items-center space-x-2">
                                {unreadCount > 0 && (
                                    <button
                                        onClick={markAllRead}
                                        className="text-xs text-primary-600 hover:text-primary-700 font-semibold inline-flex items-center"
                                    >
                                        <Check className="h-3 w-3 mr-1" />
                                        Mark read
                                    </button>
                                )}
                                {notifications.length > 0 && (
                                    <button
                                        onClick={clearAll}
                                        className="text-xs text-slate-400 hover:text-rose-600 transition-colors"
                                        title="Clear all"
                                    >
                                        <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* List */}
                        <div className="max-h-80 overflow-y-auto divide-y divide-slate-50">
                            {loading ? (
                                <div className="p-8 text-center">
                                    <div className="h-8 w-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                                    <p className="text-xs font-semibold text-slate-700">Loading...</p>
                                </div>
                            ) : notifications.length === 0 ? (
                                <div className="p-8 text-center">
                                    <div className="h-12 w-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                                        <Bell className="h-6 w-6" />
                                    </div>
                                    <p className="text-xs font-semibold text-slate-700">
                                        No notifications
                                    </p>
                                    <p className="text-[11px] text-slate-400 mt-0.5">
                                        You're all caught up with your clinical alerts!
                                    </p>
                                </div>
                            ) : (
                                notifications.map((n) => (
                                    <Link
                                        key={n._id}
                                        to={n.link || "/dashboard"}
                                        onClick={() => {
                                            if (!n.read) markAsRead(n._id);
                                            setIsOpen(false);
                                        }}
                                        className={`block p-3.5 hover:bg-slate-50 transition-colors relative ${
                                            !n.read ? "bg-primary-50/30" : ""
                                        }`}
                                    >
                                        <div className="flex items-start space-x-3">
                                            <div className="h-8 w-8 rounded-xl bg-white border border-slate-100 shadow-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                                                {getIcon(n.type)}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between">
                                                    <p
                                                        className={`text-xs font-semibold truncate ${
                                                            !n.read
                                                                ? "text-slate-900"
                                                                : "text-slate-700"
                                                        }`}
                                                    >
                                                        {n.title}
                                                    </p>
                                                    <span className="text-[10px] text-slate-400 flex-shrink-0 ml-2">
                                                        {formatTime(n.createdAt)}
                                                    </span>
                                                </div>
                                                <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                                                    {n.message}
                                                </p>
                                            </div>
                                            {!n.read && (
                                                <span className="h-2 w-2 rounded-full bg-primary-600 flex-shrink-0 self-center"></span>
                                            )}
                                        </div>
                                    </Link>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        <div className="p-2.5 bg-slate-50/50 border-t border-slate-100 text-center">
                            <Link
                                to="/dashboard"
                                onClick={() => setIsOpen(false)}
                                className="text-[11px] font-semibold text-primary-600 hover:text-primary-700 inline-flex items-center"
                            >
                                <Sparkles className="h-3 w-3 mr-1 text-primary-500" />
                                MediCare360 Live Alert System
                            </Link>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default NotificationCenter;
