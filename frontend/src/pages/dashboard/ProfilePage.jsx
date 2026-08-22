import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import {
    UserCircle,
    Mail,
    Phone,
    MapPin,
    Droplets,
    CalendarDays,
    AlertCircle,
    Stethoscope,
    Save,
    ShieldCheck,
    Sparkles,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { authAPI } from "../../services/api";
import Spinner from "../../components/Spinner";
import toast from "react-hot-toast";

const ProfilePage = () => {
    const { user, updateUser, isPatient, isDoctor } = useAuth();
    const [saving, setSaving] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();

    useEffect(() => {
        if (!user) return;
        reset({
            name: user?.name || "",
            phone: user?.phone || "",
            dateOfBirth: user?.patientProfile?.dateOfBirth
                ? new Date(user.patientProfile.dateOfBirth)
                    .toISOString()
                    .split("T")[0]
                : "",
            gender: user?.patientProfile?.gender || "",
            bloodGroup: user?.patientProfile?.bloodGroup || "",
            address: user?.patientProfile?.address || "",
            emergencyContact: user?.patientProfile?.emergencyContact || "",
            allergies: user?.patientProfile?.allergies?.join(", ") || "",
            medicalHistory: user?.patientProfile?.medicalHistory?.join(", ") || "",
            specialization: user?.doctorProfile?.specialization || "",
            licenseNumber: user?.doctorProfile?.licenseNumber || "",
            experience: user?.doctorProfile?.experience || "",
            consultationFee: user?.doctorProfile?.consultationFee || "",
            bio: user?.doctorProfile?.bio || "",
        });
    }, [user, reset]);

    const onSubmit = async (data) => {
        setSaving(true);
        try {
            const profileData = {
                name: data.name,
                phone: data.phone,
            };

            if (isPatient) {
                const existing = user?.patientProfile || {};
                profileData.patientProfile = {
                    dateOfBirth: data.dateOfBirth || existing.dateOfBirth || "",
                    gender: data.gender || existing.gender || "",
                    bloodGroup: data.bloodGroup || existing.bloodGroup || "",
                    address: data.address || existing.address || "",
                    emergencyContact: data.emergencyContact || existing.emergencyContact || "",
                    allergies: data.allergies
                        ? data.allergies.split(",").map((a) => a.trim()).filter(Boolean)
                        : existing.allergies || [],
                    medicalHistory: data.medicalHistory
                        ? data.medicalHistory.split(",").map((m) => m.trim()).filter(Boolean)
                        : existing.medicalHistory || [],
                };
            }

            if (isDoctor) {
                const existing = user?.doctorProfile || {};
                profileData.doctorProfile = {
                    specialization: data.specialization || existing.specialization || "",
                    licenseNumber: data.licenseNumber || existing.licenseNumber || "",
                    experience: data.experience ? Number(data.experience) : existing.experience || 0,
                    consultationFee: data.consultationFee ? Number(data.consultationFee) : existing.consultationFee || 0,
                    bio: data.bio || existing.bio || "",
                };
            }

            const { data: response } = await authAPI.updateProfile(profileData);
            updateUser(response.user);
            toast.success("Profile updated successfully!");
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to update profile"
            );
        } finally {
            setSaving(false);
        }
    };

    const getInitials = (name) => {
        return name
            ?.split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2) || "U";
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                    Personal EHR Profile & Clinical Identity
                </h2>
                <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                    Update demographic details, clinical vitals reference, and contact records
                </p>
            </div>

            {/* Profile Header Banner */}
            <div className="card p-6 bg-white border border-slate-100 shadow-sm flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-primary-600 to-indigo-600 flex items-center justify-center text-xl font-black text-white shadow-md flex-shrink-0">
                        {getInitials(user?.name)}
                    </div>
                    <div>
                        <div className="flex items-center space-x-2">
                            <h3 className="text-lg font-bold text-slate-900 leading-tight">
                                {user?.name}
                            </h3>
                            <ShieldCheck className="h-4 w-4 text-emerald-500" />
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5 flex items-center">
                            <Mail className="h-3.5 w-3.5 mr-1" />
                            {user?.email}
                        </p>
                    </div>
                </div>
                <span className="badge badge-purple text-xs capitalize font-bold">
                    {user?.role} Portal
                </span>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Basic Identity */}
                <div className="card p-6 bg-white border border-slate-100 space-y-4 form-card">
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                        Primary Account Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div>
                            <label className="label-field text-xs">Full Legal Name</label>
                            <div className="relative mt-1">
                                <UserCircle className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <input
                                    {...register("name", {
                                        required: "Name is required",
                                    })}
                                    className="input-field pl-10 text-xs font-semibold"
                                />
                            </div>
                            {errors.name && (
                                <p className="mt-1 text-xs text-rose-600 font-semibold error-message">
                                    {errors.name.message}
                                </p>
                            )}
                        </div>
                        <div>
                            <label className="label-field text-xs">Primary Phone Number</label>
                            <div className="relative mt-1">
                                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <input
                                    {...register("phone")}
                                    className="input-field pl-10 text-xs font-semibold"
                                    placeholder="+1 (555) 000-0000"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Patient Profile */}
                {isPatient && (
                    <div className="card p-6 bg-white border border-slate-100 space-y-4 form-card">
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                            Health & Clinical Demographics
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                            <div>
                                <label className="label-field text-xs">Date of Birth</label>
                                <div className="relative mt-1">
                                    <CalendarDays className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <input
                                        type="date"
                                        {...register("dateOfBirth")}
                                        className="input-field pl-10 text-xs font-semibold"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="label-field text-xs">Biological Gender</label>
                                <select
                                    {...register("gender")}
                                    className="input-field text-xs font-semibold mt-1"
                                >
                                    <option value="">Select gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other / Non-Binary</option>
                                </select>
                            </div>
                            <div>
                                <label className="label-field text-xs">Blood Group</label>
                                <div className="relative mt-1">
                                    <Droplets className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <select
                                        {...register("bloodGroup")}
                                        className="input-field pl-10 text-xs font-semibold"
                                    >
                                        <option value="">Select blood group</option>
                                        {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                                            (bg) => (
                                                <option key={bg} value={bg}>
                                                    {bg}
                                                </option>
                                            )
                                        )}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="label-field text-xs">
                                    Emergency Contact Phone
                                </label>
                                <div className="relative mt-1">
                                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <input
                                        {...register("emergencyContact")}
                                        className="input-field pl-10 text-xs font-semibold"
                                        placeholder="Family / Guardian contact"
                                    />
                                </div>
                            </div>
                            <div className="md:col-span-2">
                                <label className="label-field text-xs">Residential Address</label>
                                <div className="relative mt-1">
                                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <input
                                        {...register("address")}
                                        className="input-field pl-10 text-xs font-semibold"
                                        placeholder="Street, City, State, ZIP code"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="label-field text-xs">
                                    Known Allergies (comma separated)
                                </label>
                                <div className="relative mt-1">
                                    <AlertCircle className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-rose-400" />
                                    <input
                                        {...register("allergies")}
                                        className="input-field pl-10 text-xs font-semibold"
                                        placeholder="e.g. Penicillin, Peanuts, Pollen"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="label-field text-xs">
                                    Medical History (comma separated)
                                </label>
                                <div className="relative mt-1">
                                    <AlertCircle className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-amber-400" />
                                    <input
                                        {...register("medicalHistory")}
                                        className="input-field pl-10 text-xs font-semibold"
                                        placeholder="e.g. Hypertension, Asthma, Type-2 Diabetes"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Doctor Profile */}
                {isDoctor && (
                    <div className="card p-6 bg-white border border-slate-100 space-y-4 form-card">
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                            Clinical Accreditation & Practice Details
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                            <div>
                                <label className="label-field text-xs">
                                    Primary Specialty
                                </label>
                                <div className="relative mt-1">
                                    <Stethoscope className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <input
                                        {...register("specialization")}
                                        className="input-field pl-10 text-xs font-semibold"
                                        placeholder="e.g. Cardiology"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="label-field text-xs">
                                    Medical License ID
                                </label>
                                <div className="relative mt-1">
                                    <Stethoscope className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <input
                                        {...register("licenseNumber")}
                                        className="input-field pl-10 text-xs font-semibold"
                                        placeholder="e.g. MD-CARD-001"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="label-field text-xs">
                                    Clinical Experience (Years)
                                </label>
                                <input
                                    type="number"
                                    {...register("experience")}
                                    className="input-field text-xs font-semibold mt-1"
                                    placeholder="15"
                                />
                            </div>
                            <div>
                                <label className="label-field text-xs">
                                    Consultation Fee ($ USD)
                                </label>
                                <input
                                    type="number"
                                    {...register("consultationFee")}
                                    className="input-field text-xs font-semibold mt-1"
                                    placeholder="75"
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="label-field text-xs">
                                    Physician Bio & Background
                                </label>
                                <textarea
                                    {...register("bio")}
                                    rows={4}
                                    className="input-field text-xs mt-1"
                                    placeholder="Describe your medical training, board certifications, and clinical philosophy..."
                                />
                            </div>
                        </div>
                    </div>
                )}

                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={saving}
                        className="btn-primary py-2.5 px-6 text-xs font-bold flex items-center shadow-md"
                    >
                        {saving ? (
                            <Spinner size="sm" />
                        ) : (
                            <>
                                <Save className="h-4 w-4 mr-1.5" />
                                Save & Update Profile
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ProfilePage;