import { useState } from "react";
import { useForm } from "react-hook-form";
import {
    Lock,
    KeyRound,
    ShieldCheck,
    Eye,
    EyeOff,
    Bell,
    CheckCircle2,
    ShieldAlert,
    User,
} from "lucide-react";
import { authAPI } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import Spinner from "../../components/Spinner";
import toast from "react-hot-toast";

const SettingsPage = () => {
    const { user } = useAuth();
    const [saving, setSaving] = useState(false);
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [notificationsEnabled, setNotificationsEnabled] = useState({
        appointments: true,
        labs: true,
        emailSummaries: false,
    });

    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors },
    } = useForm();

    const newPassword = watch("newPassword");

    const onSubmit = async (data) => {
        setSaving(true);
        try {
            await authAPI.changePassword({
                currentPassword: data.currentPassword,
                newPassword: data.newPassword,
            });
            toast.success("Password changed successfully!");
            reset();
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to change password"
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                    Account Security & Preferences
                </h2>
                <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                    Manage your credentials, encrypted EHR settings, and notification alerts
                </p>
            </div>

            {/* User Profile Summary */}
            <div className="card p-6 bg-white border border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-3.5">
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-primary-600 to-indigo-600 text-white flex items-center justify-center font-bold text-base shadow-sm">
                        {user?.name?.slice(0, 2).toUpperCase() || "U"}
                    </div>
                    <div>
                        <h3 className="font-bold text-sm text-slate-900">{user?.name}</h3>
                        <p className="text-xs text-slate-400">{user?.email}</p>
                    </div>
                </div>
                <span className="badge badge-purple text-xs capitalize font-bold">
                    {user?.role} Access
                </span>
            </div>

            {/* Notification Preferences */}
            <div className="card p-6 bg-white border border-slate-100 space-y-4">
                <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                        <Bell className="h-5 w-5" />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-slate-900">
                            Clinical Alerts & Notification Feeds
                        </h3>
                        <p className="text-xs text-slate-400">
                            Select which updates you wish to receive in real-time
                        </p>
                    </div>
                </div>

                <div className="space-y-3 pt-2 text-xs">
                    <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 cursor-pointer">
                        <div>
                            <p className="font-bold text-slate-800">Appointment Reminders & Telehealth Invites</p>
                            <p className="text-slate-400 text-[11px]">Instant alerts when consultations are confirmed or launched</p>
                        </div>
                        <input
                            type="checkbox"
                            checked={notificationsEnabled.appointments}
                            onChange={(e) =>
                                setNotificationsEnabled({
                                    ...notificationsEnabled,
                                    appointments: e.target.checked,
                                })
                            }
                            className="h-4 w-4 rounded text-primary-600 focus:ring-primary-500 cursor-pointer"
                        />
                    </label>

                    <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 cursor-pointer">
                        <div>
                            <p className="font-bold text-slate-800">Diagnostic Pathology & Lab Results</p>
                            <p className="text-slate-400 text-[11px]">Receive notification immediately when lab reports are finalized</p>
                        </div>
                        <input
                            type="checkbox"
                            checked={notificationsEnabled.labs}
                            onChange={(e) =>
                                setNotificationsEnabled({
                                    ...notificationsEnabled,
                                    labs: e.target.checked,
                                })
                            }
                            className="h-4 w-4 rounded text-primary-600 focus:ring-primary-500 cursor-pointer"
                        />
                    </label>
                </div>
            </div>

            {/* Change Password Form */}
            <div className="card p-6 bg-white border border-slate-100">
                <div className="flex items-center mb-6">
                    <div className="h-10 w-10 rounded-xl bg-primary-100 flex items-center justify-center">
                        <ShieldCheck className="h-5 w-5 text-primary-600" />
                    </div>
                    <div className="ml-3">
                        <h3 className="text-sm font-bold text-slate-900">
                            Account Security & Passkey
                        </h3>
                        <p className="text-xs text-slate-400">
                            Update your credentials to safeguard your electronic health record
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="label-field text-xs">Current Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <input
                                type={showCurrentPassword ? "text" : "password"}
                                {...register("currentPassword", {
                                    required: "Current password is required",
                                })}
                                className="input-field pl-10 pr-10 text-xs font-semibold"
                                placeholder="Enter current password"
                            />
                            <button
                                type="button"
                                onClick={() =>
                                    setShowCurrentPassword(!showCurrentPassword)
                                }
                                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                            >
                                {showCurrentPassword ? (
                                    <EyeOff className="h-4 w-4" />
                                ) : (
                                    <Eye className="h-4 w-4" />
                                )}
                            </button>
                        </div>
                        {errors.currentPassword && (
                            <p className="mt-1 text-xs text-rose-600 font-semibold">
                                {errors.currentPassword.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="label-field text-xs">New Password</label>
                        <div className="relative">
                            <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <input
                                type={showNewPassword ? "text" : "password"}
                                {...register("newPassword", {
                                    required: "New password is required",
                                    minLength: {
                                        value: 6,
                                        message:
                                            "Password must be at least 6 characters",
                                    },
                                })}
                                className="input-field pl-10 pr-10 text-xs font-semibold"
                                placeholder="Create a strong password (min 6 chars)"
                            />
                            <button
                                type="button"
                                onClick={() => setShowNewPassword(!showNewPassword)}
                                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                            >
                                {showNewPassword ? (
                                    <EyeOff className="h-4 w-4" />
                                ) : (
                                    <Eye className="h-4 w-4" />
                                )}
                            </button>
                        </div>
                        {errors.newPassword && (
                            <p className="mt-1 text-xs text-rose-600 font-semibold">
                                {errors.newPassword.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="label-field text-xs">Confirm New Password</label>
                        <div className="relative">
                            <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                {...register("confirmPassword", {
                                    required: "Please confirm your new password",
                                    validate: (value) =>
                                        value === newPassword ||
                                        "Passwords do not match",
                                })}
                                className="input-field pl-10 pr-10 text-xs font-semibold"
                                placeholder="Re-type new password"
                            />
                            <button
                                type="button"
                                onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                            >
                                {showConfirmPassword ? (
                                    <EyeOff className="h-4 w-4" />
                                ) : (
                                    <Eye className="h-4 w-4" />
                                )}
                            </button>
                        </div>
                        {errors.confirmPassword && (
                            <p className="mt-1 text-xs text-rose-600 font-semibold">
                                {errors.confirmPassword.message}
                            </p>
                        )}
                    </div>

                    <div className="flex justify-end pt-4 border-t border-slate-100">
                        <button
                            type="submit"
                            disabled={saving}
                            className="btn-primary py-2.5 px-6 text-xs font-bold flex items-center"
                        >
                            {saving ? (
                                <Spinner size="sm" />
                            ) : (
                                <>
                                    <Lock className="h-3.5 w-3.5 mr-1.5" />
                                    Update Password
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Compliance Info */}
            <div className="card p-6 bg-white border border-slate-100">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
                    Security & Regulatory Compliance
                </h3>
                <div className="space-y-3 text-xs">
                    <div className="flex justify-between py-2 border-b border-slate-100">
                        <span className="text-slate-500">HIPAA Compliance</span>
                        <span className="badge badge-green text-[10px] font-bold">
                            Active & Certified
                        </span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-100">
                        <span className="text-slate-500">Encryption Level</span>
                        <span className="inline-flex items-center text-slate-800 font-bold">
                            <ShieldCheck className="h-3.5 w-3.5 mr-1 text-emerald-500" />
                            AES-256 at Rest & TLS 1.3
                        </span>
                    </div>
                    <div className="flex justify-between py-2">
                        <span className="text-slate-500">Support Desk</span>
                        <span className="font-semibold text-primary-600">
                            support@medicare360.com
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;