import { useState, useEffect } from "react";
import {
    FileText,
    Pill,
    Activity,
    ChevronDown,
    ChevronUp,
    Stethoscope,
    Plus,
    Printer,
    Search,
    Shield,
    Calendar,
    Download,
    Eye,
    Paperclip,
    Image as ImageIcon,
} from "lucide-react";
import { recordAPI } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import Spinner from "../../components/Spinner";
import CreateMedicalRecordModal from "../../components/CreateMedicalRecordModal";
import PrescriptionPrintModal from "../../components/PrescriptionPrintModal";

const MedicalRecordsPage = () => {
    const { isPatient, isDoctor, isAdmin } = useAuth();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedId, setExpandedId] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");

    // Modals
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [selectedPrintRecord, setSelectedPrintRecord] = useState(null);

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        setLoading(true);
        try {
            const { data } = await recordAPI.getMy();
            setRecords(data.records || []);
            if (data.records?.length > 0 && !expandedId) {
                setExpandedId(data.records[0]._id);
            }
        } catch (error) {
            console.error("Failed to fetch records:", error);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });
    };

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const filteredRecords = records.filter((r) => {
        const query = searchTerm.toLowerCase();
        const diagMatch = r.diagnosis?.toLowerCase().includes(query);
        const docMatch = r.doctor?.name?.toLowerCase().includes(query);
        const patientMatch = r.patient?.name?.toLowerCase().includes(query);
        const sxMatch = r.symptoms?.toLowerCase().includes(query);
        return diagMatch || docMatch || patientMatch || sxMatch;
    });

    return (
        <div className="space-y-6 max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Medical Records & Clinical Prescriptions
                    </h2>
                    <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                        Encrypted electronic health records, diagnostic evaluations & official prescriptions
                    </p>
                </div>
                {(isDoctor || isAdmin) && (
                    <button
                        onClick={() => setIsCreateOpen(true)}
                        className="btn-primary flex items-center"
                    >
                        <Plus className="h-4 w-4 mr-1.5" />
                        New Medical Record
                    </button>
                )}
            </div>

            {/* Search Bar */}
            <div className="card p-3 flex items-center bg-white">
                <Search className="h-4 w-4 text-slate-400 mr-2 flex-shrink-0 ml-1" />
                <input
                    type="text"
                    placeholder="Filter records by diagnosis, symptoms, physician, or patient name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none"
                />
            </div>

            {/* Records Content */}
            {loading ? (
                <div className="flex justify-center py-20">
                    <Spinner size="lg" />
                </div>
            ) : filteredRecords.length === 0 ? (
                <div className="card p-12 text-center bg-white">
                    <div className="h-16 w-16 rounded-3xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
                        <FileText className="h-8 w-8" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 mb-1">
                        No Medical Records Found
                    </h3>
                    <p className="text-xs text-slate-500 max-w-md mx-auto mb-6">
                        {searchTerm
                            ? "No medical records matched your filter criteria."
                            : isPatient
                            ? "Your medical records and digital prescriptions will be recorded here following your consultations."
                            : "No medical records have been documented in the system yet."}
                    </p>
                    {(isDoctor || isAdmin) && (
                        <button
                            onClick={() => setIsCreateOpen(true)}
                            className="btn-primary text-xs"
                        >
                            <Plus className="h-4 w-4 mr-1.5" />
                            Create First Clinical Record
                        </button>
                    )}
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredRecords.map((record) => {
                        const isExpanded = expandedId === record._id;
                        return (
                            <div
                                key={record._id}
                                className="card bg-white border border-slate-100 overflow-hidden transition-all duration-200"
                            >
                                {/* Header Toggle Button */}
                                <div
                                    onClick={() => toggleExpand(record._id)}
                                    className="p-5 sm:p-6 cursor-pointer hover:bg-slate-50/70 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                                >
                                    <div className="flex items-start sm:items-center space-x-4">
                                        <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-600 text-white flex items-center justify-center font-bold shadow-sm flex-shrink-0">
                                            <FileText className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <div className="flex items-center space-x-2">
                                                <h3 className="text-base font-bold text-slate-900 leading-tight">
                                                    {record.diagnosis}
                                                </h3>
                                                {record.prescriptions?.length > 0 && (
                                                    <span className="badge badge-green text-[10px]">
                                                        ℞ {record.prescriptions.length} Meds
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-xs text-slate-500 mt-1 flex items-center space-x-2">
                                                <span>{formatDate(record.createdAt)}</span>
                                                <span>·</span>
                                                <span className="font-semibold text-slate-700">
                                                    {isPatient
                                                        ? record.doctor?.name || "Dr. Attending Physician"
                                                        : `Patient: ${record.patient?.name || "Patient"}`}
                                                </span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Action buttons & expand indicator */}
                                    <div className="flex items-center space-x-2 self-end md:self-center">
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedPrintRecord(record);
                                            }}
                                            className="btn-secondary py-1.5 px-3 text-xs font-semibold flex items-center"
                                            title="Print Prescription Slip"
                                        >
                                            <Printer className="h-3.5 w-3.5 mr-1 text-primary-600" />
                                            Print Rx
                                        </button>
                                        <div className="p-1.5 text-slate-400 rounded-lg">
                                            {isExpanded ? (
                                                <ChevronUp className="h-5 w-5" />
                                            ) : (
                                                <ChevronDown className="h-5 w-5" />
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Expanded Clinical EHR Details */}
                                {isExpanded && (
                                    <div className="px-6 pb-6 pt-4 border-t border-slate-100 space-y-6 bg-slate-50/40 animate-fade-in">
                                        {/* Vitals Summary Ribbon */}
                                        {record.vitals && (
                                            <div>
                                                <div className="flex items-center space-x-2 mb-3">
                                                    <Activity className="h-4 w-4 text-primary-600" />
                                                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                                                        Clinical Vitals Recorded
                                                    </h4>
                                                </div>
                                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                                                    <VitalCard
                                                        label="Blood Pressure"
                                                        value={record.vitals.bloodPressure || "120/80"}
                                                        unit="mmHg"
                                                    />
                                                    <VitalCard
                                                        label="Heart Rate"
                                                        value={record.vitals.heartRate || "72"}
                                                        unit="bpm"
                                                    />
                                                    <VitalCard
                                                        label="Temperature"
                                                        value={record.vitals.temperature || "98.6"}
                                                        unit="°F"
                                                    />
                                                    <VitalCard
                                                        label="SpO2 Oxygen"
                                                        value={record.vitals.oxygenSaturation || "98"}
                                                        unit="%"
                                                    />
                                                    <VitalCard
                                                        label="Weight"
                                                        value={record.vitals.weight || "70"}
                                                        unit="kg"
                                                    />
                                                    <VitalCard
                                                        label="Height"
                                                        value={record.vitals.height || "175"}
                                                        unit="cm"
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        {/* Symptoms & Treatment Plan */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {record.symptoms && (
                                                <div className="p-4 rounded-2xl bg-white border border-slate-100 space-y-1">
                                                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                                        Symptoms Observed
                                                    </span>
                                                    <p className="text-xs text-slate-700 leading-relaxed font-medium">
                                                        {record.symptoms}
                                                    </p>
                                                </div>
                                            )}
                                            {record.treatmentPlan && (
                                                <div className="p-4 rounded-2xl bg-white border border-slate-100 space-y-1">
                                                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                                        Treatment & Recovery Plan
                                                    </span>
                                                    <p className="text-xs text-slate-700 leading-relaxed font-medium">
                                                        {record.treatmentPlan}
                                                    </p>
                                                </div>
                                            )}
                                        </div>

                                        {/* Prescriptions Rx Table */}
                                        {record.prescriptions?.length > 0 && (
                                            <div className="space-y-3">
                                                <div className="flex items-center space-x-2">
                                                    <Pill className="h-4 w-4 text-emerald-600" />
                                                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                                        Prescription Medication Orders
                                                    </h4>
                                                </div>
                                                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                                                    <table className="w-full text-left text-xs">
                                                        <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-100">
                                                            <tr>
                                                                <th className="px-4 py-3">Medicine</th>
                                                                <th className="px-4 py-3">Dosage</th>
                                                                <th className="px-4 py-3">Frequency</th>
                                                                <th className="px-4 py-3">Duration</th>
                                                                <th className="px-4 py-3">Instructions</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="divide-y divide-slate-100 text-slate-700">
                                                            {record.prescriptions.map((rx, idx) => (
                                                                <tr key={idx} className="hover:bg-slate-50/50">
                                                                    <td className="px-4 py-3 font-bold text-slate-900">
                                                                        {rx.medicineName}
                                                                    </td>
                                                                    <td className="px-4 py-3">{rx.dosage}</td>
                                                                    <td className="px-4 py-3">{rx.frequency}</td>
                                                                    <td className="px-4 py-3">{rx.duration}</td>
                                                                    <td className="px-4 py-3 text-slate-500">
                                                                        {rx.instructions || "-"}
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        )}

                                        {/* Doctor Notes */}
                                        {record.notes && (
                                            <div className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/60">
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 block mb-1">
                                                    Physician's Private Clinical Note
                                                </span>
                                                <p className="text-xs text-amber-900 leading-relaxed font-medium">
                                                    {record.notes}
                                                </p>
                                            </div>
                                        )}

                                        {/* Attached Files */}
                                        {record.attachments?.length > 0 && (
                                            <div className="space-y-2">
                                                <div className="flex items-center space-x-2">
                                                    <Paperclip className="h-4 w-4 text-primary-600" />
                                                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                                        Attached Files
                                                    </h4>
                                                </div>
                                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                                    {record.attachments.map((file, idx) => (
                                                        <a
                                                            key={idx}
                                                            href={file.fileUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="group relative rounded-xl border border-slate-200 overflow-hidden hover:border-primary-300 hover:shadow-md transition-all"
                                                        >
                                                            {file.fileType?.startsWith("image/") ? (
                                                                <img
                                                                    src={file.fileUrl}
                                                                    alt={file.fileName}
                                                                    className="w-full h-24 object-cover"
                                                                />
                                                            ) : (
                                                                <div className="w-full h-24 bg-slate-100 flex flex-col items-center justify-center">
                                                                    <FileText className="h-8 w-8 text-slate-400" />
                                                                    <span className="text-[10px] text-slate-500 mt-1 truncate px-2 w-full text-center">
                                                                        {file.fileType?.split("/")[1]?.toUpperCase()}
                                                                    </span>
                                                                </div>
                                                            )}
                                                            <div className="p-2 bg-white">
                                                                <p className="text-[10px] font-semibold text-slate-700 truncate">
                                                                    {file.fileName}
                                                                </p>
                                                                <p className="text-[9px] text-slate-400">
                                                                    {(file.fileSize / 1024).toFixed(1)} KB
                                                                </p>
                                                            </div>
                                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                                                <Eye className="h-5 w-5 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md" />
                                                            </div>
                                                        </a>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Create Record Modal */}
            <CreateMedicalRecordModal
                isOpen={isCreateOpen}
                onClose={() => setIsCreateOpen(false)}
                onSuccess={fetchRecords}
            />

            {/* Prescription Print Modal */}
            <PrescriptionPrintModal
                isOpen={!!selectedPrintRecord}
                onClose={() => setSelectedPrintRecord(null)}
                record={selectedPrintRecord}
            />
        </div>
    );
};

const VitalCard = ({ label, value, unit }) => (
    <div className="bg-white rounded-xl p-2.5 border border-slate-100 text-center shadow-sm">
        <span className="text-[10px] font-semibold text-slate-400 block truncate">
            {label}
        </span>
        <span className="text-sm font-extrabold text-slate-800 mt-0.5 block">
            {value} <span className="text-[10px] text-slate-400 font-normal">{unit}</span>
        </span>
    </div>
);

export default MedicalRecordsPage;