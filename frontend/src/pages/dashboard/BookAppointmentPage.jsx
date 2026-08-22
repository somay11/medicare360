import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
    CalendarDays,
    Clock,
    Stethoscope,
    Video,
    Phone,
    MapPin,
    ArrowLeft,
    CheckCircle2,
    ShieldCheck,
    Sparkles,
} from "lucide-react";
import { doctorAPI, appointmentAPI } from "../../services/api";
import Spinner from "../../components/Spinner";
import toast from "react-hot-toast";

const BookAppointmentPage = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [initialDoctor, setInitialDoctor] = useState(searchParams.get("doctor") || "");

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
    } = useForm({
        defaultValues: {
            doctor: initialDoctor,
            type: "video",
            time: "10:00 AM",
            date: "",
        },
    });

    const selectedDoctorId = watch("doctor");
    const selectedType = watch("type");
    const selectedTime = watch("time");

    useEffect(() => {
        fetchDoctors();
    }, [initialDoctor]);

    const fetchDoctors = async () => {
        setLoading(true);
        try {
            const { data } = await doctorAPI.getAll();
            setDoctors(data.doctors || []);
            if (!initialDoctor && data.doctors?.length > 0) {
                setValue("doctor", data.doctors[0]._id);
            }
        } catch (error) {
            console.error("Failed to fetch doctors:", error);
        } finally {
            setLoading(false);
        }
    };

    const selectedDoctor = doctors.find((d) => d._id === selectedDoctorId);

    const timeSlots = [
        "09:00 AM",
        "09:30 AM",
        "10:00 AM",
        "10:30 AM",
        "11:00 AM",
        "11:30 AM",
        "02:00 PM",
        "02:30 PM",
        "03:00 PM",
        "03:30 PM",
        "04:00 PM",
        "04:30 PM",
    ];

    const getMinDate = () => {
        const today = new Date();
        today.setDate(today.getDate() + 1);
        return today.toISOString().split("T")[0];
    };

    const onSubmit = async (data) => {
        setSubmitting(true);
        try {
            await appointmentAPI.create({
                doctor: data.doctor,
                date: data.date,
                time: data.time,
                reason: data.reason,
                type: data.type,
            });
            toast.success("Consultation appointment scheduled successfully!");
            navigate("/appointments");
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to book appointment"
            );
        } finally {
            setSubmitting(false);
        }
    };

    const getInitials = (name) => {
        return name
            ?.split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2) || "MD";
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
            >
                <ArrowLeft className="h-4 w-4 mr-1.5" />
                Back to Appointments
            </button>

            <div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                    Schedule a Specialist Consultation
                </h2>
                <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                    Select your physician, appointment format, and reserved clinical time slot
                </p>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <Spinner size="lg" />
                </div>
            ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Doctor Selection Roster */}
                    <div className="card p-6 bg-white border border-slate-100 space-y-4 form-card">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                                1. Select Medical Specialist
                            </h3>
                            <span className="text-xs text-primary-600 font-semibold">
                                {doctors.length} Physicians Available
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {doctors.map((doctor) => {
                                const isSelected = selectedDoctorId === doctor._id;
                                return (
                                    <label
                                        key={doctor._id}
                                        className={`radio-card flex items-center p-4 rounded-2xl border-2 cursor-pointer ${
                                            isSelected
                                                ? "border-primary-600 bg-primary-50/40 shadow-sm"
                                                : "border-slate-100 hover:border-slate-300 bg-white"
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            value={doctor._id}
                                            {...register("doctor", {
                                                required: "Please select a doctor",
                                            })}
                                            className="sr-only"
                                        />
                                        <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-primary-600 to-indigo-600 flex items-center justify-center text-sm font-bold text-white shadow-sm flex-shrink-0">
                                            {getInitials(doctor.name)}
                                        </div>
                                        <div className="ml-3 flex-1 min-w-0">
                                            <div className="flex items-center space-x-1">
                                                <p className="font-bold text-slate-900 text-xs truncate">
                                                    {doctor.name}
                                                </p>
                                                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
                                            </div>
                                            <p className="text-[11px] font-semibold text-primary-600 truncate">
                                                {doctor.doctorProfile?.specialization}
                                            </p>
                                            <p className="text-[10px] text-slate-400 mt-0.5">
                                                ${doctor.doctorProfile?.consultationFee || 75} Fee · {doctor.doctorProfile?.experience || 5} yrs exp
                                            </p>
                                        </div>
                                        {isSelected && (
                                            <CheckCircle2 className="h-5 w-5 text-primary-600 flex-shrink-0 ml-2" />
                                        )}
                                    </label>
                                );
                            })}
                        </div>
                        {errors.doctor && (
                            <p className="text-xs text-rose-600 font-semibold error-message">
                                {errors.doctor.message}
                            </p>
                        )}
                    </div>

                    {/* Consultation Mode & Date */}
                    <div className="card p-6 bg-white border border-slate-100 space-y-6 form-card">
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                            2. Consultation Mode & Date
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Visit Mode Cards */}
                            <div>
                                <label className="label-field text-xs">Consultation Format</label>
                                <div className="grid grid-cols-3 gap-2 mt-1">
                                    {[
                                        { value: "video", icon: Video, label: "Telehealth Video" },
                                        { value: "in-person", icon: MapPin, label: "In-Clinic Visit" },
                                        { value: "phone", icon: Phone, label: "Phone Audio" },
                                    ].map((mode) => {
                                        const Icon = mode.icon;
                                        const isSelected = selectedType === mode.value;
                                        return (
                                            <label key={mode.value} className="cursor-pointer">
                                                <input
                                                    type="radio"
                                                    value={mode.value}
                                                    {...register("type")}
                                                    className="sr-only"
                                                />
                                                <div
                                                    className={`radio-card flex flex-col items-center p-3 rounded-2xl border-2 text-center ${
                                                        isSelected
                                                            ? "border-primary-600 bg-primary-50 text-primary-900 font-bold shadow-sm"
                                                            : "border-slate-100 hover:border-slate-200 text-slate-600 font-medium"
                                                    }`}
                                                >
                                                    <Icon className={`h-5 w-5 mb-1 ${isSelected ? "text-primary-600" : "text-slate-400"}`} />
                                                    <span className="text-[11px]">{mode.label}</span>
                                                </div>
                                            </label>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Date Picker */}
                            <div>
                                <label className="label-field text-xs">Preferred Date</label>
                                <div className="relative mt-1">
                                    <CalendarDays className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <input
                                        type="date"
                                        min={getMinDate()}
                                        {...register("date", {
                                            required: "Please select an appointment date",
                                        })}
                                        className="input-field pl-10 text-xs font-semibold"
                                    />
                                </div>
                                {errors.date && (
                                    <p className="mt-1 text-xs text-rose-600 font-semibold error-message">
                                        {errors.date.message}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Time Slot Selector */}
                        <div>
                            <label className="label-field text-xs">Available Time Slots</label>
                            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 mt-1">
                                {timeSlots.map((time) => {
                                    const isSelected = selectedTime === time;
                                    return (
                                        <label key={time} className="cursor-pointer">
                                            <input
                                                type="radio"
                                                value={time}
                                                {...register("time", {
                                                    required: "Please select a time slot",
                                                })}
                                                className="sr-only"
                                            />
                                            <div
                                                className={`time-slot flex items-center justify-center px-3 py-2 rounded-xl text-xs ${
                                                    isSelected
                                                        ? "bg-slate-900 text-white font-bold shadow-sm"
                                                        : "bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 font-medium"
                                                }`}
                                            >
                                                <Clock className={`h-3 w-3 mr-1 ${isSelected ? "text-primary-300" : "text-slate-400"}`} />
                                                {time}
                                            </div>
                                        </label>
                                    );
                                })}
                            </div>
                            {errors.time && (
                                <p className="mt-1 text-xs text-rose-600 font-semibold error-message">
                                    {errors.time.message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Reason For Visit */}
                    <div className="card p-6 bg-white border border-slate-100 space-y-3 form-card">
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                            3. Reason for Medical Consultation
                        </h3>
                        <textarea
                            {...register("reason", {
                                required: "Please describe the reason for your visit",
                                minLength: {
                                    value: 6,
                                    message: "Please provide a brief description (min 6 characters)",
                                },
                            })}
                            rows={3}
                            className="input-field text-xs"
                            placeholder="Describe symptoms, primary concerns, or ongoing medications for the physician..."
                        />
                        {errors.reason && (
                            <p className="text-xs text-rose-600 font-semibold error-message">
                                {errors.reason.message}
                            </p>
                        )}
                    </div>

                    {/* Summary Receipt Box */}
                    {selectedDoctor && (
                        <div className="card p-5 bg-gradient-to-r from-slate-900 to-indigo-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg form-card">
                            <div className="flex items-center space-x-3.5">
                                <div className="h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center font-bold text-white">
                                    <Sparkles className="h-5 w-5 text-amber-300" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-300">Appointment Summary</p>
                                    <p className="text-sm font-bold text-white">{selectedDoctor.name}</p>
                                    <p className="text-[11px] text-primary-300 capitalize">{selectedType} Consultation</p>
                                </div>
                            </div>
                            <div className="text-right flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 border-white/10 pt-2 sm:pt-0">
                                <span className="text-[11px] text-slate-300">Total Consultation Fee</span>
                                <span className="text-xl font-black text-white">
                                    ${selectedDoctor.doctorProfile?.consultationFee || 75}
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Submit Button */}
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={submitting}
                            className="btn-primary py-3 px-8 text-xs sm:text-sm font-bold shadow-md flex items-center"
                        >
                            {submitting ? (
                                <Spinner size="sm" />
                            ) : (
                                <>
                                    <Stethoscope className="h-4 w-4 mr-2" />
                                    Confirm & Book Appointment
                                </>
                            )}
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
};

export default BookAppointmentPage;
;