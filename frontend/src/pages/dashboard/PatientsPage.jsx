import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
    Search,
    Users,
    Mail,
    Phone,
    Droplets,
    CalendarDays,
    FileText,
    ArrowRight,
    Plus,
    UserCheck,
} from "lucide-react";
import { patientAPI } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import Spinner from "../../components/Spinner";
import CreateMedicalRecordModal from "../../components/CreateMedicalRecordModal";

const PatientsPage = () => {
    const { isDoctor, isAdmin } = useAuth();
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [selectedPatientForRecord, setSelectedPatientForRecord] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchPatients();
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);

    const fetchPatients = async () => {
        setLoading(true);
        try {
            const params = {};
            if (search) params.search = search;

            const { data } = await patientAPI.getAll(params);
            setPatients(data.patients || []);
        } catch (error) {
            console.error("Failed to fetch patients:", error);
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

    return (
        <div className="space-y-6 max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Patient Clinical Directory
                    </h2>
                    <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                        Centralized health profiles, clinical histories, and contact records
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <span className="badge badge-blue text-xs font-bold">
                        {patients.length} Registered Patients
                    </span>
                </div>
            </div>

            {/* Search */}
            <div className="card p-3 flex items-center bg-white">
                <Search className="h-4 w-4 text-slate-400 mr-2 flex-shrink-0 ml-1" />
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search patients by full name, email address, or phone number..."
                    className="w-full bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none"
                />
            </div>

            {/* Patients Grid */}
            {loading ? (
                <div className="flex justify-center py-20">
                    <Spinner size="lg" />
                </div>
            ) : patients.length === 0 ? (
                <div className="card p-12 text-center bg-white">
                    <Users className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-slate-800 mb-1">
                        No Patients Found
                    </h3>
                    <p className="text-xs text-slate-500 max-w-md mx-auto">
                        {search
                            ? "No patient records matched your search query."
                            : "No registered patients have been logged in the system yet."}
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {patients.map((patient) => (
                        <div
                            key={patient._id}
                            className="card p-5 bg-white border border-slate-100 hover:shadow-card hover:border-primary-200 transition-all duration-300 flex flex-col justify-between group"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center space-x-3.5">
                                        <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-primary-600 to-indigo-600 flex items-center justify-center text-sm font-extrabold text-white shadow-md flex-shrink-0">
                                            {getInitials(patient.name)}
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className="font-bold text-sm text-slate-900 truncate group-hover:text-primary-600 transition-colors">
                                                {patient.name}
                                            </h3>
                                            <p className="text-[11px] text-slate-400">
                                                Registered: {formatDate(patient.createdAt)}
                                            </p>
                                        </div>
                                    </div>

                                    {patient.patientProfile?.bloodGroup && (
                                        <span className="badge badge-red text-[10px] font-bold">
                                            {patient.patientProfile.bloodGroup}
                                        </span>
                                    )}
                                </div>

                                <div className="space-y-2 text-xs text-slate-600 mb-4 bg-slate-50 p-3 rounded-xl">
                                    <div className="flex items-center truncate">
                                        <Mail className="h-3.5 w-3.5 mr-2 text-slate-400 flex-shrink-0" />
                                        <span className="truncate">{patient.email}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <Phone className="h-3.5 w-3.5 mr-2 text-slate-400 flex-shrink-0" />
                                        <span>{patient.phone || "No phone registered"}</span>
                                    </div>
                                    {patient.patientProfile?.dateOfBirth && (
                                        <div className="flex items-center">
                                            <CalendarDays className="h-3.5 w-3.5 mr-2 text-slate-400 flex-shrink-0" />
                                            <span>DOB: {formatDate(patient.patientProfile.dateOfBirth)}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-3 border-t border-slate-100 gap-2">
                                {(isDoctor || isAdmin) && (
                                    <button
                                        type="button"
                                        onClick={() => setSelectedPatientForRecord(patient._id)}
                                        className="btn-secondary py-1.5 px-3 text-xs font-semibold flex items-center"
                                        title="Create Medical Record"
                                    >
                                        <Plus className="h-3 w-3 mr-1 text-primary-600" />
                                        Write Rx
                                    </button>
                                )}
                                <Link
                                    to={`/patients/${patient._id}`}
                                    className="btn-primary py-1.5 px-3.5 text-xs font-bold flex items-center ml-auto"
                                >
                                    EHR Profile
                                    <ArrowRight className="h-3 w-3 ml-1 group-hover:translate-x-0.5 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Quick Prescribe Modal */}
            <CreateMedicalRecordModal
                isOpen={!!selectedPatientForRecord}
                onClose={() => setSelectedPatientForRecord(null)}
                onSuccess={fetchPatients}
                initialPatientId={selectedPatientForRecord}
            />
        </div>
    );
};

export default PatientsPage;