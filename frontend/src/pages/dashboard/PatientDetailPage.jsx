import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    Mail,
    Phone,
    Droplets,
    CalendarDays,
    MapPin,
    AlertCircle,
    FileText,
    FlaskConical,
    CalendarDays as CalendarIcon,
    Activity,
    Plus,
    Printer,
    CheckCircle2,
    Shield,
    HeartPulse,
} from "lucide-react";
import { patientAPI } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import Spinner from "../../components/Spinner";
import CreateMedicalRecordModal from "../../components/CreateMedicalRecordModal";
import CreateLabReportModal from "../../components/CreateLabReportModal";
import PrescriptionPrintModal from "../../components/PrescriptionPrintModal";

const PatientDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isDoctor, isAdmin } = useAuth();
    const [patient, setPatient] = useState(null);
    const [appointments, setAppointments] = useState([]);
    const [records, setRecords] = useState([]);
    const [labs, setLabs] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("overview");

    // Modals
    const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
    const [isLabModalOpen, setIsLabModalOpen] = useState(false);
    const [printRecord, setPrintRecord] = useState(null);

    useEffect(() => {
        fetchPatientData();
    }, [id]);

    const fetchPatientData = async () => {
        setLoading(true);
        try {
            const [patientRes, apptRes, recordRes, labRes, statsRes] =
                await Promise.all([
                    patientAPI.getById(id),
                    patientAPI.getAppointments(id),
                    patientAPI.getRecords(id),
                    patientAPI.getLabs(id),
                    patientAPI.getStats(id),
                ]);

            setPatient(patientRes.data.patient);
            setAppointments(apptRes.data.appointments || []);
            setRecords(recordRes.data.records || []);
            setLabs(labRes.data.labs || []);
            setStats(statsRes.data.stats);
        } catch (error) {
            console.error("Failed to fetch patient data:", error);
        } finally {
            setLoading(false);
        }
    };

    const getInitials = (name) => {
        return name
            ?.split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2) || "PT";
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-US", {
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

    const tabs = [
        { id: "overview", label: "Clinical Overview" },
        { id: "appointments", label: `Appointments (${appointments.length})` },
        { id: "records", label: `EHR Records & Rx (${records.length})` },
        { id: "labs", label: `Pathology Labs (${labs.length})` },
    ];

    if (loading) {
        return (
            <div className="flex justify-center py-20">
                <Spinner size="lg" />
            </div>
        );
    }

    if (!patient) {
        return (
            <div className="text-center py-20 card p-10 bg-white border border-slate-100 max-w-md mx-auto">
                <h2 className="text-xl font-bold text-slate-900 mb-2">
                    Patient Profile Not Found
                </h2>
                <Link to="/patients" className="btn-primary text-xs">
                    Back to Patients
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-6 max-w-6xl mx-auto">
            {/* Back button & Action Bar */}
            <div className="flex items-center justify-between">
                <button
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
                >
                    <ArrowLeft className="h-4 w-4 mr-1.5" />
                    Back to Directory
                </button>

                {(isDoctor || isAdmin) && (
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={() => setIsLabModalOpen(true)}
                            className="btn-emerald py-1.5 px-3 text-xs font-bold flex items-center"
                        >
                            <FlaskConical className="h-3.5 w-3.5 mr-1" />
                            New Lab Test
                        </button>
                        <button
                            onClick={() => setIsRecordModalOpen(true)}
                            className="btn-primary py-1.5 px-3 text-xs font-bold flex items-center"
                        >
                            <Plus className="h-3.5 w-3.5 mr-1" />
                            New Clinical Record
                        </button>
                    </div>
                )}
            </div>

            {/* Patient Header Card */}
            <div className="card p-6 bg-white border border-slate-100 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center space-x-4">
                        <div className="h-20 w-20 rounded-3xl bg-gradient-to-tr from-primary-600 to-indigo-600 flex items-center justify-center text-2xl font-black text-white shadow-md flex-shrink-0">
                            {getInitials(patient.name)}
                        </div>
                        <div>
                            <div className="flex items-center space-x-2">
                                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                                    {patient.name}
                                </h2>
                                {patient.patientProfile?.bloodGroup && (
                                    <span className="badge badge-red text-xs font-bold">
                                        Blood: {patient.patientProfile.bloodGroup}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-500 font-medium">
                                <span className="inline-flex items-center">
                                    <Mail className="h-3.5 w-3.5 mr-1 text-slate-400" />
                                    {patient.email}
                                </span>
                                <span className="inline-flex items-center">
                                    <Phone className="h-3.5 w-3.5 mr-1 text-slate-400" />
                                    {patient.phone || "No phone"}
                                </span>
                                {patient.patientProfile?.dateOfBirth && (
                                    <span className="inline-flex items-center">
                                        <CalendarDays className="h-3.5 w-3.5 mr-1 text-slate-400" />
                                        DOB: {formatDate(patient.patientProfile.dateOfBirth)}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    {stats && (
                        <div className="grid grid-cols-3 gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center">
                            <div className="px-3">
                                <span className="text-lg font-black text-primary-600 block">
                                    {stats.totalAppointments}
                                </span>
                                <span className="text-[10px] uppercase font-bold text-slate-400">
                                    Visits
                                </span>
                            </div>
                            <div className="px-3 border-x border-slate-200">
                                <span className="text-lg font-black text-emerald-600 block">
                                    {stats.totalRecords}
                                </span>
                                <span className="text-[10px] uppercase font-bold text-slate-400">
                                    Records
                                </span>
                            </div>
                            <div className="px-3">
                                <span className="text-lg font-black text-purple-600 block">
                                    {stats.totalLabs}
                                </span>
                                <span className="text-[10px] uppercase font-bold text-slate-400">
                                    Labs
                                </span>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex space-x-2 border-b border-slate-200 pb-2 overflow-x-auto">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                            activeTab === tab.id
                                ? "bg-primary-600 text-white shadow-sm"
                                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab: Overview */}
            {activeTab === "overview" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Health Profile */}
                    <div className="card p-6 bg-white border border-slate-100 space-y-4">
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                            Physiological Profile & Demographics
                        </h3>
                        <div className="space-y-3 text-xs text-slate-600">
                            <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50">
                                <span className="text-slate-400 font-semibold">Blood Type</span>
                                <span className="font-bold text-slate-800">
                                    {patient.patientProfile?.bloodGroup || "O+ (Default)"}
                                </span>
                            </div>
                            <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50">
                                <span className="text-slate-400 font-semibold">Gender</span>
                                <span className="font-bold text-slate-800 capitalize">
                                    {patient.patientProfile?.gender || "Not specified"}
                                </span>
                            </div>
                            <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50">
                                <span className="text-slate-400 font-semibold">Primary Address</span>
                                <span className="font-bold text-slate-800">
                                    {patient.patientProfile?.address || "New York, USA"}
                                </span>
                            </div>
                            <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50">
                                <span className="text-slate-400 font-semibold">Emergency Contact</span>
                                <span className="font-bold text-slate-800">
                                    {patient.patientProfile?.emergencyContact || "+1 (555) 019-2831"}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Allergies & Medical History */}
                    <div className="card p-6 bg-white border border-slate-100 space-y-4">
                        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                            Clinical Alerts & History
                        </h3>
                        <div>
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                                Known Allergies
                            </span>
                            {patient.patientProfile?.allergies?.length > 0 ? (
                                <div className="flex flex-wrap gap-1.5">
                                    {patient.patientProfile.allergies.map((a, idx) => (
                                        <span
                                            key={idx}
                                            className="badge badge-red text-xs flex items-center"
                                        >
                                            <AlertCircle className="h-3 w-3 mr-1" />
                                            {a}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-xs text-slate-500 bg-slate-50 p-2.5 rounded-xl">
                                    No active pharmaceutical or food allergies documented.
                                </p>
                            )}
                        </div>

                        <div>
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                                Chronic & Pre-existing Conditions
                            </span>
                            {patient.patientProfile?.medicalHistory?.length > 0 ? (
                                <div className="flex flex-wrap gap-1.5">
                                    {patient.patientProfile.medicalHistory.map((h, idx) => (
                                        <span key={idx} className="badge badge-yellow text-xs">
                                            {h}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-xs text-slate-500 bg-slate-50 p-2.5 rounded-xl">
                                    No significant chronic clinical history recorded.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Tab: Appointments */}
            {activeTab === "appointments" && (
                <div className="space-y-3">
                    {appointments.length === 0 ? (
                        <div className="card p-12 text-center bg-white">
                            <CalendarIcon className="h-12 w-12 text-slate-300 mx-auto mb-2" />
                            <p className="text-xs text-slate-500">No appointments logged for this patient</p>
                        </div>
                    ) : (
                        appointments.map((appt) => (
                            <div
                                key={appt._id}
                                className="card p-5 bg-white border border-slate-100 flex items-center justify-between"
                            >
                                <div>
                                    <h4 className="font-bold text-sm text-slate-900">
                                        {appt.doctor?.name || "Dr. Specialist"}
                                    </h4>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        {formatDate(appt.date)} · {appt.time} · {appt.reason || "General Consult"}
                                    </p>
                                </div>
                                <span className={`badge ${getStatusBadge(appt.status)} text-xs capitalize`}>
                                    {appt.status}
                                </span>
                            </div>
                        ))
                    )}
                </div>
            )}

            {/* Tab: Records */}
            {activeTab === "records" && (
                <div className="space-y-4">
                    {records.length === 0 ? (
                        <div className="card p-12 text-center bg-white">
                            <FileText className="h-12 w-12 text-slate-300 mx-auto mb-2" />
                            <p className="text-xs text-slate-500">No medical records documented yet</p>
                        </div>
                    ) : (
                        records.map((r) => (
                            <div
                                key={r._id}
                                className="card p-5 bg-white border border-slate-100 space-y-3"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <div className="h-10 w-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                                            <FileText className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm text-slate-900">
                                                {r.diagnosis}
                                            </h4>
                                            <p className="text-[11px] text-slate-500">
                                                {formatDate(r.createdAt)} · {r.doctor?.name || "Dr. Physician"}
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setPrintRecord(r)}
                                        className="btn-secondary py-1.5 px-3 text-xs font-semibold flex items-center"
                                    >
                                        <Printer className="h-3.5 w-3.5 mr-1 text-primary-600" />
                                        Print Slip
                                    </button>
                                </div>

                                {r.prescriptions?.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5 pt-2">
                                        {r.prescriptions.map((rx, idx) => (
                                            <span key={idx} className="badge badge-green text-xs font-bold">
                                                ℞ {rx.medicineName} ({rx.dosage}) - {rx.frequency}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            )}

            {/* Tab: Labs */}
            {activeTab === "labs" && (
                <div className="space-y-4">
                    {labs.length === 0 ? (
                        <div className="card p-12 text-center bg-white">
                            <FlaskConical className="h-12 w-12 text-slate-300 mx-auto mb-2" />
                            <p className="text-xs text-slate-500">No lab pathology reports available</p>
                        </div>
                    ) : (
                        labs.map((lab) => (
                            <div
                                key={lab._id}
                                className="card p-5 bg-white border border-slate-100 flex items-center justify-between"
                            >
                                <div className="flex items-center space-x-3">
                                    <div className="h-10 w-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                                        <FlaskConical className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm text-slate-900">
                                            {lab.testName}
                                        </h4>
                                        <p className="text-[11px] text-slate-500">
                                            {formatDate(lab.testDate)} · {lab.testCategory}
                                        </p>
                                    </div>
                                </div>
                                <span className={`badge ${lab.status === "completed" ? "badge-green" : "badge-yellow"} text-xs capitalize`}>
                                    {lab.status}
                                </span>
                            </div>
                        ))
                    )}
                </div>
            )}

            {/* Create Record Modal */}
            <CreateMedicalRecordModal
                isOpen={isRecordModalOpen}
                onClose={() => setIsRecordModalOpen(false)}
                onSuccess={fetchPatientData}
                initialPatientId={patient._id}
            />

            {/* Create Lab Report Modal */}
            <CreateLabReportModal
                isOpen={isLabModalOpen}
                onClose={() => setIsLabModalOpen(false)}
                onSuccess={fetchPatientData}
                initialPatientId={patient._id}
            />

            {/* Prescription Print Modal */}
            <PrescriptionPrintModal
                isOpen={!!printRecord}
                onClose={() => setPrintRecord(null)}
                record={printRecord}
            />
        </div>
    );
};

export default PatientDetailPage;