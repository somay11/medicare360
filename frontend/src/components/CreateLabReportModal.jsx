import { useState, useEffect, useRef } from "react";
import {
    X,
    Plus,
    Trash2,
    FlaskConical,
    CheckCircle2,
    Calendar,
    FileCheck,
    Upload,
    Paperclip,
    XCircle,
    Image as ImageIcon,
    FileText,
    Eye,
} from "lucide-react";
import { labAPI, patientAPI, uploadAPI } from "../services/api";
import Spinner from "./Spinner";
import toast from "react-hot-toast";

const testCategories = [
    "Hematology",
    "Biochemistry",
    "Lipid Profile",
    "Endocrinology",
    "Microbiology",
    "Immunology",
    "Radiology",
    "Urinalysis",
    "Cardiology",
];

const CreateLabReportModal = ({ isOpen, onClose, onSuccess, initialPatientId }) => {
    const [patients, setPatients] = useState([]);
    const [loadingPatients, setLoadingPatients] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        patient: initialPatientId || "",
        testName: "Complete Blood Count (CBC)",
        testCategory: "Hematology",
        testDate: new Date().toISOString().split("T")[0],
        status: "completed",
        summary: "All parameters are within normal physiological limits.",
        notes: "",
        results: [
            {
                parameter: "Hemoglobin",
                value: "14.2",
                unit: "g/dL",
                referenceRange: "13.8 - 17.2",
                isNormal: true,
            },
            {
                parameter: "White Blood Cells (WBC)",
                value: "6.8",
                unit: "10^3/uL",
                referenceRange: "4.5 - 11.0",
                isNormal: true,
            },
            {
                parameter: "Platelet Count",
                value: "250",
                unit: "10^3/uL",
                referenceRange: "150 - 450",
                isNormal: true,
            },
        ],
        attachments: [],
    });

    const [uploadingFiles, setUploadingFiles] = useState(false);
    const [uploadedFiles, setUploadedFiles] = useState([]);
    const fileInputRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            fetchPatients();
            if (initialPatientId) {
                setFormData((prev) => ({ ...prev, patient: initialPatientId }));
            }
        }
    }, [isOpen, initialPatientId]);

    const fetchPatients = async () => {
        setLoadingPatients(true);
        try {
            const { data } = await patientAPI.getAll();
            const list = data?.patients || [];
            setPatients(list);
            if (!formData.patient && list.length > 0 && !initialPatientId) {
                setFormData((prev) => ({ ...prev, patient: list[0]._id }));
            }
        } catch (error) {
            console.error("Failed to fetch patients", error);
            toast.error(error.response?.data?.message || "Failed to load patients");
        } finally {
            setLoadingPatients(false);
        }
    };

    const handleResultChange = (index, field, val) => {
        const updated = [...formData.results];
        updated[index][field] = val;
        setFormData((prev) => ({ ...prev, results: updated }));
    };

    const addResultRow = () => {
        setFormData((prev) => ({
            ...prev,
            results: [
                ...prev.results,
                {
                    parameter: "",
                    value: "",
                    unit: "",
                    referenceRange: "",
                    isNormal: true,
                },
            ],
        }));
    };

    const removeResultRow = (index) => {
        if (formData.results.length === 1) return;
        setFormData((prev) => ({
            ...prev,
            results: prev.results.filter((_, i) => i !== index),
        }));
    };

    const handleFileUpload = async (e) => {
        const files = Array.from(e.target.files || []);
        if (files.length === 0) return;

        setUploadingFiles(true);
        try {
            for (const file of files) {
                if (file.size > 5 * 1024 * 1024) {
                    toast.error(`${file.name} exceeds 5MB limit`);
                    continue;
                }
                const { data } = await uploadAPI.uploadFile(file);
                if (data?.file) {
                    setUploadedFiles((prev) => [...prev, data.file]);
                }
            }
            toast.success("Files uploaded successfully!");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to upload file");
        } finally {
            setUploadingFiles(false);
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        }
    };

    const removeUploadedFile = (index) => {
        setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
    };

    const getFileIcon = (fileType) => {
        if (fileType.startsWith("image/")) return <ImageIcon className="h-4 w-4" />;
        return <FileText className="h-4 w-4" />;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.patient) {
            toast.error("Please select a patient");
            return;
        }
        if (!formData.testName.trim()) {
            toast.error("Please specify the test name");
            return;
        }

        setSubmitting(true);
        try {
            await labAPI.create({
                ...formData,
                attachments: uploadedFiles,
            });
            toast.success("Lab report created successfully!");
            onSuccess();
            onClose();
            setUploadedFiles([]);
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to create lab report"
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
            <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-slide-up my-auto">
                {/* Header */}
                <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 px-6 py-5 text-white flex items-center justify-between flex-shrink-0">
                    <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                            <FlaskConical className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold">New Diagnostic Lab Report</h3>
                            <p className="text-xs text-emerald-100">
                                Enter pathology or clinical laboratory test results
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-xl hover:bg-white/20 text-white/80 hover:text-white transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Form Content */}
                <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 flex-1">
                    {/* Patient & Test Name */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="label-field">Select Patient *</label>
                            {loadingPatients ? (
                                <div className="py-2 text-xs text-slate-500">Loading patients...</div>
                            ) : (
                                <select
                                    value={formData.patient}
                                    onChange={(e) =>
                                        setFormData({ ...formData, patient: e.target.value })
                                    }
                                    className="input-field"
                                    required
                                >
                                    <option value="">-- Choose Patient --</option>
                                    {patients.length === 0 ? (
                                        <option value="" disabled>No patients found</option>
                                    ) : (
                                        patients.map((p) => (
                                            <option key={p._id} value={p._id}>
                                                {p.name} ({p.email || "Patient"})
                                            </option>
                                        ))
                                    )}
                                </select>
                            )}
                        </div>

                        <div>
                            <label className="label-field">Test Name *</label>
                            <input
                                type="text"
                                placeholder="e.g. Fasting Lipid Panel, HbA1c"
                                value={formData.testName}
                                onChange={(e) =>
                                    setFormData({ ...formData, testName: e.target.value })
                                }
                                className="input-field"
                                required
                            />
                        </div>
                    </div>

                    {/* Category, Date & Status */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                            <label className="label-field">Category</label>
                            <select
                                value={formData.testCategory}
                                onChange={(e) =>
                                    setFormData({ ...formData, testCategory: e.target.value })
                                }
                                className="input-field"
                            >
                                {testCategories.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="label-field">Test Date</label>
                            <input
                                type="date"
                                value={formData.testDate}
                                onChange={(e) =>
                                    setFormData({ ...formData, testDate: e.target.value })
                                }
                                className="input-field"
                                required
                            />
                        </div>

                        <div>
                            <label className="label-field">Status</label>
                            <select
                                value={formData.status}
                                onChange={(e) =>
                                    setFormData({ ...formData, status: e.target.value })
                                }
                                className="input-field"
                            >
                                <option value="completed">Completed</option>
                                <option value="pending">Pending</option>
                                <option value="abnormal">Abnormal / Critical</option>
                            </select>
                        </div>
                    </div>

                    {/* Test Parameters Dynamic Table */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <FileCheck className="h-4 w-4 text-emerald-600" />
                                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                    Test Parameters & Findings
                                </h4>
                            </div>
                            <button
                                type="button"
                                onClick={addResultRow}
                                className="inline-flex items-center text-xs font-semibold text-emerald-600 hover:text-emerald-700"
                            >
                                <Plus className="h-3.5 w-3.5 mr-1" />
                                Add Parameter
                            </button>
                        </div>

                        <div className="space-y-2">
                            {formData.results.map((r, idx) => (
                                <div
                                    key={idx}
                                    className="grid grid-cols-12 gap-2 items-center p-3 rounded-2xl bg-slate-50 border border-slate-200/80"
                                >
                                    <div className="col-span-12 sm:col-span-4">
                                        <input
                                            type="text"
                                            placeholder="Parameter (e.g. Glucose)"
                                            value={r.parameter}
                                            onChange={(e) =>
                                                handleResultChange(idx, "parameter", e.target.value)
                                            }
                                            className="input-field py-1.5 text-xs"
                                        />
                                    </div>
                                    <div className="col-span-4 sm:col-span-2">
                                        <input
                                            type="text"
                                            placeholder="Value (95)"
                                            value={r.value}
                                            onChange={(e) =>
                                                handleResultChange(idx, "value", e.target.value)
                                            }
                                            className="input-field py-1.5 text-xs"
                                        />
                                    </div>
                                    <div className="col-span-4 sm:col-span-2">
                                        <input
                                            type="text"
                                            placeholder="Unit (mg/dL)"
                                            value={r.unit}
                                            onChange={(e) =>
                                                handleResultChange(idx, "unit", e.target.value)
                                            }
                                            className="input-field py-1.5 text-xs"
                                        />
                                    </div>
                                    <div className="col-span-4 sm:col-span-2">
                                        <input
                                            type="text"
                                            placeholder="Range (70-99)"
                                            value={r.referenceRange}
                                            onChange={(e) =>
                                                handleResultChange(idx, "referenceRange", e.target.value)
                                            }
                                            className="input-field py-1.5 text-xs"
                                        />
                                    </div>
                                    <div className="col-span-12 sm:col-span-2 flex items-center justify-between sm:justify-end space-x-2">
                                        <label className="flex items-center space-x-1 text-[11px] font-medium text-slate-600 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={r.isNormal}
                                                onChange={(e) =>
                                                    handleResultChange(idx, "isNormal", e.target.checked)
                                                }
                                                className="rounded text-emerald-600 focus:ring-emerald-500"
                                            />
                                            <span>Normal</span>
                                        </label>
                                        <button
                                            type="button"
                                            onClick={() => removeResultRow(idx)}
                                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                                            disabled={formData.results.length === 1}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* File Attachments Section */}
                    <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                            <Paperclip className="h-4 w-4 text-emerald-600" />
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                Attach Lab Report Documents / Images
                            </h4>
                        </div>

                        {/* Uploaded Files List */}
                        {uploadedFiles.length > 0 && (
                            <div className="space-y-2">
                                {uploadedFiles.map((file, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200"
                                    >
                                        <div className="flex items-center space-x-2 min-w-0 flex-1">
                                            <div className="h-8 w-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                                                {getFileIcon(file.fileType)}
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-xs font-semibold text-slate-800 truncate">
                                                    {file.fileName}
                                                </p>
                                                <p className="text-[10px] text-slate-400">
                                                    {(file.fileSize / 1024).toFixed(1)} KB
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2 flex-shrink-0">
                                            <a
                                                href={file.fileUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg"
                                                title="View file"
                                            >
                                                <Eye className="h-3.5 w-3.5" />
                                            </a>
                                            <button
                                                type="button"
                                                onClick={() => removeUploadedFile(idx)}
                                                className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                                                title="Remove file"
                                            >
                                                <XCircle className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Upload Button */}
                        <div>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
                                multiple
                                onChange={handleFileUpload}
                                className="hidden"
                                id="lab-file-upload"
                            />
                            <label
                                htmlFor="lab-file-upload"
                                className={`inline-flex items-center px-4 py-2.5 rounded-xl border-2 border-dashed border-slate-300 hover:border-emerald-400 cursor-pointer transition-colors ${
                                    uploadingFiles ? "opacity-50 pointer-events-none" : ""
                                }`}
                            >
                                {uploadingFiles ? (
                                    <Spinner size="sm" />
                                ) : (
                                    <>
                                        <Upload className="h-4 w-4 mr-2 text-slate-500" />
                                        <span className="text-xs font-semibold text-slate-600">
                                            {uploadedFiles.length > 0
                                                ? "Add More Files"
                                                : "Upload Lab Report Documents"}
                                        </span>
                                    </>
                                )}
                            </label>
                            <p className="text-[10px] text-slate-400 mt-1 ml-1">
                                Supports: images, PDF, DOC, XLS (max 5MB each)
                            </p>
                        </div>
                    </div>

                    {/* Summary & Notes */}
                    <div className="space-y-4">
                        <div>
                            <label className="label-field">Clinical Impression & Summary</label>
                            <textarea
                                rows={2}
                                placeholder="Summary notes on test results..."
                                value={formData.summary}
                                onChange={(e) =>
                                    setFormData({ ...formData, summary: e.target.value })
                                }
                                className="input-field text-xs"
                            />
                        </div>
                    </div>

                    {/* Modal Footer */}
                    <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-100">
                        <button
                            type="button"
                            onClick={onClose}
                            className="btn-secondary"
                            disabled={submitting}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="btn-emerald"
                        >
                            {submitting ? (
                                <Spinner size="sm" />
                            ) : (
                                <>
                                    <CheckCircle2 className="h-4 w-4 mr-2" />
                                    Publish Lab Report
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateLabReportModal;
