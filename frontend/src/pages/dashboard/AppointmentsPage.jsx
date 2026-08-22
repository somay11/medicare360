import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
    CalendarDays,
    Plus,
    CheckCircle2,
    XCircle,
    Clock,
    Video,
    Phone,
    MapPin,
    Search,
    Stethoscope,
    FileText,
    AlertCircle,
} from "lucide-react";
import { appointmentAPI } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import Spinner from "../../components/Spinner";
import VideoConsultModal from "../../components/VideoConsultModal";
import CreateMedicalRecordModal from "../../components/CreateMedicalRecordModal";
import toast from "react-hot-toast";

const AppointmentsPage = () => {
    const { user, isPatient, isDoctor, isAdmin } = useAuth();
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");

    // Modals
    const [videoConsultAppointment, setVideoConsultAppointment] = useState(null);
    const [prescribePatientId, setPrescribePatientId] = useState(null);

    useEffect(() => {
        fetchAppointments();
    }, [filter]);

    const fetchAppointments = async () => {
        setLoading(true);
        try {
            const params = {};
            if (filter !== "all") params.status = filter;

            const { data } = await appointmentAPI.getMy(params);
            setAppointments(data.appointments || []);
        } catch (error) {
            console.error("Failed to fetch appointments:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            await appointmentAPI.updateStatus(id, { status });
            toast.success(`Appointment marked as ${status}`);
            fetchAppointments();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update appointment");
        }
    };

    const handleCancel = async (id) => {
        if (!window.confirm("Are you sure you want to cancel this appointment?")) return;
        try {
            await appointmentAPI.cancel(id);
            toast.success("Appointment cancelled");
            fetchAppointments();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to cancel appointment");
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
            year: "numeric",
        });
    };

    const getStatusBadge = (status) => {
        const badges = {
            pending: "badge-yellow",
            confirmed: "badge-blue",
            completed: "badge-green",
            cancelled: "badge-red",
            "no-show": "badge-gray",
        };
        return badges[status] || "badge-gray";
    };

    const getTypeIcon = (type) => {
        switch (type) {
            case "video":
                return <Video className="h-4 w-4 text-primary-600" />;
            case "phone":
                return <Phone className="h-4 w-4 text-emerald-600" />;
            default:
                return <MapPin className="h-4 w-4 text-amber-600" />;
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

    const filters = [
        { value: "all", label: "All Appointments" },
        { value: "pending", label: "Pending" },
        { value: "confirmed", label: "Confirmed" },
        { value: "completed", label: "Completed" },
        { value: "cancelled", label: "Cancelled" },
    ];

    const filteredAppointments = appointments.filter((appt) => {
        const query = searchTerm.toLowerCase();
        const docName = appt.doctor?.name?.toLowerCase() || "";
        const patName = appt.patient?.name?.toLowerCase() || "";
        const reason = appt.reason?.toLowerCase() || "";
        return docName.includes(query) || patName.includes(query) || reason.includes(query);
    });

    return (
        <div className="space-y-6 max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Appointments & Telehealth Consultations
                    </h2>
                    <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                        Schedule, manage, join video consultations, and coordinate clinical visits
                    </p>
                </div>
                {isPatient && (
                    <Link to="/appointments/book" className="btn-primary flex items-center">
                        <Plus className="h-4 w-4 mr-1.5" />
                        Book Appointment
                    </Link>
                )}
            </div>

            {/* Toolbar & Filters */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5 p-1 bg-slate-200/60 rounded-2xl">
                    {filters.map((f) => (
                        <button
                            key={f.value}
                            onClick={() => setFilter(f.value)}
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                                filter === f.value
                                    ? "bg-white text-slate-900 shadow-sm"
                                    : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
                            }`}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>

                <div className="card p-2 px-3 flex items-center bg-white min-w-[260px]">
                    <Search className="h-4 w-4 text-slate-400 mr-2 flex-shrink-0" />
                    <input
                        type="text"
                        placeholder="Search doctor, patient, reason..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none"
                    />
                </div>
            </div>

            {/* Appointments List */}
            {loading ? (
                <div className="flex justify-center py-20">
                    <Spinner size="lg" />
                </div>
            ) : filteredAppointments.length === 0 ? (
                <div className="card p-12 text-center bg-white">
                    <div className="h-16 w-16 rounded-3xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
                        <CalendarDays className="h-8 w-8" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 mb-1">
                        No Appointments Found
                    </h3>
                    <p className="text-xs text-slate-500 max-w-md mx-auto mb-6">
                        {filter === "all"
                            ? "You do not have any appointments scheduled yet."
                            : `No appointments currently marked as ${filter}.`}
                    </p>
                    {isPatient && (
                        <Link to="/appointments/book" className="btn-primary text-xs">
                            <Plus className="h-4 w-4 mr-1.5" />
                            Book Appointment with Specialist
                        </Link>
                    )}
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredAppointments.map((appointment) => (
                        <div
                            key={appointment._id}
                            className="card p-6 bg-white border border-slate-100 hover:shadow-card transition-all"
                        >
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                                {/* Doctor / Patient Info */}
                                <div className="flex items-center space-x-4">
                                    <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-primary-600 to-indigo-600 flex items-center justify-center text-base font-bold text-white shadow-sm flex-shrink-0">
                                        {isPatient
                                            ? getInitials(appointment.doctor?.name)
                                            : getInitials(appointment.patient?.name)}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-base text-slate-900 leading-tight">
                                            {isPatient
                                                ? appointment.doctor?.name || "Dr. Medical Specialist"
                                                : appointment.patient?.name || "Patient"}
                                        </h3>
                                        <p className="text-xs font-semibold text-primary-600 mt-0.5">
                                            {isPatient
                                                ? appointment.doctor?.doctorProfile?.specialization || "Clinical Specialist"
                                                : appointment.patient?.email}
                                        </p>
                                        <div className="flex items-center space-x-2 mt-1">
                                            <span className="inline-flex items-center text-xs font-medium text-slate-500">
                                                {getTypeIcon(appointment.type)}
                                                <span className="ml-1 capitalize">{appointment.type} Visit</span>
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Date & Time */}
                                <div className="flex items-center space-x-6 bg-slate-50 p-3.5 rounded-2xl border border-slate-100 text-xs">
                                    <div>
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                                            Date
                                        </span>
                                        <span className="font-bold text-slate-800">
                                            {formatDate(appointment.date)}
                                        </span>
                                    </div>
                                    <div className="border-l border-slate-200 pl-4">
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                                            Time Slot
                                        </span>
                                        <span className="font-bold text-slate-800">
                                            {appointment.time}
                                        </span>
                                    </div>
                                </div>

                                {/* Status & Interactive Action Controls */}
                                <div className="flex flex-wrap items-center gap-2 self-start lg:self-center">
                                    <span className={`badge ${getStatusBadge(appointment.status)} text-xs capitalize`}>
                                        {appointment.status}
                                    </span>

                                    {/* Video consult trigger button */}
                                    {appointment.type === "video" &&
                                        ["confirmed", "pending"].includes(appointment.status) && (
                                            <button
                                                onClick={() => setVideoConsultAppointment(appointment)}
                                                className="inline-flex items-center px-3 py-1.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all animate-pulse"
                                            >
                                                <Video className="h-3.5 w-3.5 mr-1" />
                                                Join Video Call
                                            </button>
                                        )}

                                    {/* Doctor appointment confirmation & completion buttons */}
                                    {isDoctor && appointment.status === "pending" && (
                                        <button
                                            onClick={() =>
                                                handleStatusUpdate(appointment._id, "confirmed")
                                            }
                                            className="inline-flex items-center px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-xl text-xs font-semibold border border-emerald-200 transition-colors"
                                        >
                                            <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                                            Confirm
                                        </button>
                                    )}

                                    {isDoctor && appointment.status === "confirmed" && (
                                        <>
                                            <button
                                                onClick={() =>
                                                    handleStatusUpdate(appointment._id, "completed")
                                                }
                                                className="inline-flex items-center px-3 py-1.5 bg-emerald-600 text-white hover:bg-emerald-700 rounded-xl text-xs font-semibold shadow-sm transition-colors"
                                            >
                                                <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                                                Complete
                                            </button>
                                            <button
                                                onClick={() =>
                                                    setPrescribePatientId(appointment.patient?._id)
                                                }
                                                className="inline-flex items-center px-3 py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-xl text-xs font-semibold border border-indigo-200 transition-colors"
                                                title="Write Prescription"
                                            >
                                                <FileText className="h-3.5 w-3.5 mr-1" />
                                                Prescribe
                                            </button>
                                        </>
                                    )}

                                    {/* Cancel action */}
                                    {["pending", "confirmed"].includes(appointment.status) && (
                                        <button
                                            onClick={() => handleCancel(appointment._id)}
                                            className="inline-flex items-center px-3 py-1.5 text-rose-600 hover:bg-rose-50 rounded-xl text-xs font-semibold transition-colors"
                                        >
                                            <XCircle className="h-3.5 w-3.5 mr-1" />
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Reason for Visit Ribbon */}
                            {appointment.reason && (
                                <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-600 flex items-start space-x-2">
                                    <span className="font-bold text-slate-800 flex-shrink-0">
                                        Reason:
                                    </span>
                                    <span>{appointment.reason}</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* Telehealth Video Call Modal */}
            <VideoConsultModal
                isOpen={!!videoConsultAppointment}
                onClose={() => setVideoConsultAppointment(null)}
                appointment={videoConsultAppointment}
                currentUser={user}
            />

            {/* Prescribe / Create Record Modal */}
            <CreateMedicalRecordModal
                isOpen={!!prescribePatientId}
                onClose={() => setPrescribePatientId(null)}
                onSuccess={fetchAppointments}
                initialPatientId={prescribePatientId}
            />
        </div>
    );
};

export default AppointmentsPage;