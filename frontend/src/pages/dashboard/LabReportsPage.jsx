import { useState, useEffect } from "react";
import {
    FlaskConical,
    ChevronDown,
    ChevronUp,
    AlertTriangle,
    CheckCircle2,
    Clock,
    Plus,
    Search,
    FileCheck,
    Printer,
    Paperclip,
    FileText,
    Eye,
    Image as ImageIcon,
} from "lucide-react";
import { labAPI } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import Spinner from "../../components/Spinner";
import CreateLabReportModal from "../../components/CreateLabReportModal";

const LabReportsPage = () => {
    const { isPatient, isDoctor, isAdmin } = useAuth();
    const [labs, setLabs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedId, setExpandedId] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");
    const [isCreateOpen, setIsCreateOpen] = useState(false);

    useEffect(() => {
        fetchLabs();
    }, []);

    const fetchLabs = async () => {
        setLoading(true);
        try {
            const { data } = await labAPI.getMy();
            setLabs(data.labReports || []);
            if (data.labReports?.length > 0 && !expandedId) {
                setExpandedId(data.labReports[0]._id);
            }
        } catch (error) {
            console.error("Failed to fetch lab reports:", error);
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

    const getStatusBadge = (status) => {
        const badges = {
            pending: "badge-yellow",
            completed: "badge-green",
            abnormal: "badge-red",
            "in-progress": "badge-blue",
        };
        return badges[status] || "badge-gray";
    };

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const categories = [
        "all",
        "Hematology",
        "Biochemistry",
        "Lipid Profile",
        "Endocrinology",
        "Microbiology",
    ];

    const filteredLabs = labs.filter((lab) => {
        const catMatch =
            selectedCategory === "all" ||
            lab.testCategory?.toLowerCase() === selectedCategory.toLowerCase();
        const searchMatch =
            lab.testName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            lab.patient?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            lab.summary?.toLowerCase().includes(searchTerm.toLowerCase());
        return catMatch && searchMatch;
    });

    return (
        <div className="space-y-6 max-w-6xl mx-auto">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Diagnostic Pathology & Lab Reports
                    </h2>
                    <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
                        Clinical pathology analyses, reference biomarkers and diagnostic evaluations
                    </p>
                </div>
                {(isDoctor || isAdmin) && (
                    <button
                        onClick={() => setIsCreateOpen(true)}
                        className="btn-emerald flex items-center"
                    >
                        <Plus className="h-4 w-4 mr-1.5" />
                        New Lab Report
                    </button>
                )}
            </div>

            {/* Filter & Search Toolbar */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 card p-3 flex items-center bg-white">
                    <Search className="h-4 w-4 text-slate-400 mr-2 flex-shrink-0 ml-1" />
                    <input
                        type="text"
                        placeholder="Search by test name, summary, or patient..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none"
                    />
                </div>

                <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 sm:pb-0">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap capitalize transition-all ${
                                selectedCategory === cat
                                    ? "bg-slate-900 text-white shadow-sm"
                                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Lab Reports List */}
            {loading ? (
                <div className="flex justify-center py-20">
                    <Spinner size="lg" />
                </div>
            ) : filteredLabs.length === 0 ? (
                <div className="card p-12 text-center bg-white">
                    <div className="h-16 w-16 rounded-3xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
                        <FlaskConical className="h-8 w-8" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 mb-1">
                        No Diagnostic Reports Found
                    </h3>
                    <p className="text-xs text-slate-500 max-w-md mx-auto mb-6">
                        {searchTerm || selectedCategory !== "all"
                            ? "No lab reports matched your filter query."
                            : isPatient
                            ? "Your diagnostic reports will be accessible here as soon as lab technicians complete processing."
                            : "No pathology test reports have been logged in the system yet."}
                    </p>
                    {(isDoctor || isAdmin) && (
                        <button
                            onClick={() => setIsCreateOpen(true)}
                            className="btn-emerald text-xs"
                        >
                            <Plus className="h-4 w-4 mr-1.5" />
                            Log First Diagnostic Test
                        </button>
                    )}
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredLabs.map((lab) => {
                        const isExpanded = expandedId === lab._id;
                        return (
                            <div
                                key={lab._id}
                                className="card bg-white border border-slate-100 overflow-hidden transition-all duration-200"
                            >
                                {/* Summary Card Bar */}
                                <div
                                    onClick={() => toggleExpand(lab._id)}
                                    className="p-5 sm:p-6 cursor-pointer hover:bg-slate-50/70 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                                >
                                    <div className="flex items-start sm:items-center space-x-4">
                                        <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-teal-600 to-cyan-600 text-white flex items-center justify-center font-bold shadow-sm flex-shrink-0">
                                            <FlaskConical className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <div className="flex items-center space-x-2">
                                                <h3 className="text-base font-bold text-slate-900 leading-tight">
                                                    {lab.testName}
                                                </h3>
                                                <span className="badge badge-purple text-[10px]">
                                                    {lab.testCategory}
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-500 mt-1 flex items-center space-x-2">
                                                <span>Date: {formatDate(lab.testDate)}</span>
                                                <span>·</span>
                                                <span className="font-semibold text-slate-700">
                                                    {isPatient
                                                        ? lab.doctor?.name || "Dr. Medical Pathologist"
                                                        : `Patient: ${lab.patient?.name || "Patient"}`}
                                                </span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Status and chevron */}
                                    <div className="flex items-center space-x-3 self-end md:self-center">
                                        <span className={`badge ${getStatusBadge(lab.status)} text-xs capitalize`}>
                                            {lab.status}
                                        </span>
                                        <div className="p-1.5 text-slate-400 rounded-lg">
                                            {isExpanded ? (
                                                <ChevronUp className="h-5 w-5" />
                                            ) : (
                                                <ChevronDown className="h-5 w-5" />
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Expanded Findings & Biomarkers */}
                                {isExpanded && (
                                    <div className="px-6 pb-6 pt-4 border-t border-slate-100 space-y-6 bg-slate-50/40 animate-fade-in">
                                        {/* Parameters Table */}
                                        {lab.results?.length > 0 && (
                                            <div className="space-y-2">
                                                <div className="flex items-center space-x-2">
                                                    <FileCheck className="h-4 w-4 text-emerald-600" />
                                                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                                        Laboratory Biomarkers & Test Values
                                                    </h4>
                                                </div>
                                                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                                                    <table className="w-full text-left text-xs">
                                                        <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-100">
                                                            <tr>
                                                                <th className="px-4 py-3">Parameter</th>
                                                                <th className="px-4 py-3">Test Result</th>
                                                                <th className="px-4 py-3">Unit</th>
                                                                <th className="px-4 py-3">Standard Reference Range</th>
                                                                <th className="px-4 py-3">Evaluation</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody className="divide-y divide-slate-100 text-slate-700">
                                                            {lab.results.map((r, idx) => {
                                                                const isNormal = r.isNormal ?? !r.isAbnormal;
                                                                return (
                                                                    <tr key={idx} className="hover:bg-slate-50/50">
                                                                        <td className="px-4 py-3 font-bold text-slate-900">
                                                                            {r.parameter}
                                                                        </td>
                                                                        <td className="px-4 py-3 font-bold text-slate-900">
                                                                            {r.value}
                                                                        </td>
                                                                        <td className="px-4 py-3 text-slate-500">
                                                                            {r.unit || "-"}
                                                                        </td>
                                                                        <td className="px-4 py-3 text-slate-600">
                                                                            {r.referenceRange || "-"}
                                                                        </td>
                                                                        <td className="px-4 py-3">
                                                                            {isNormal ? (
                                                                                <span className="badge badge-green text-[10px]">
                                                                                    <CheckCircle2 className="h-3 w-3 mr-1" />
                                                                                    Normal
                                                                                </span>
                                                                            ) : (
                                                                                <span className="badge badge-red text-[10px]">
                                                                                    <AlertTriangle className="h-3 w-3 mr-1" />
                                                                                    Abnormal
                                                                                </span>
                                                                            )}
                                                                        </td>
                                                                    </tr>
                                                                );
                                                            })}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        )}

                                        {/* Summary Note */}
                                        {lab.summary && (
                                            <div className="p-4 rounded-2xl bg-white border border-slate-100 space-y-1">
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                                    Clinical Pathologist Impression
                                                </span>
                                                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                                                    {lab.summary}
                                                </p>
                                            </div>
                                        )}

                                        {/* Attached Files */}
                                        {lab.attachments?.length > 0 && (
                                            <div className="space-y-2">
                                                <div className="flex items-center space-x-2">
                                                    <Paperclip className="h-4 w-4 text-emerald-600" />
                                                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                                        Attached Files
                                                    </h4>
                                                </div>
                                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                                    {lab.attachments.map((file, idx) => (
                                                        <a
                                                            key={idx}
                                                            href={file.fileUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="group relative rounded-xl border border-slate-200 overflow-hidden hover:border-emerald-300 hover:shadow-md transition-all"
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
                                                                    <span className="text-[10px] text-slate-500 mt-1 uppercase">
                                                                        {file.fileType?.split("/")[1]?.substring(0, 4) || "FILE"}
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

            {/* Create Lab Report Modal */}
            <CreateLabReportModal
                isOpen={isCreateOpen}
                onClose={() => setIsCreateOpen(false)}
                onSuccess={fetchLabs}
            />
        </div>
    );
};

export default LabReportsPage;