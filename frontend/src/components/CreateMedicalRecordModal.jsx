import { useState, useEffect, useRef } from "react";
import {
    X,
    Plus,
    Trash2,
    Activity,
    Pill,
    FileText,
    HeartPulse,
    Thermometer,
    Gauge,
    Weight,
    Stethoscope,
    Upload,
    Paperclip,
    XCircle,
    Image as ImageIcon,
} from "lucide-react";
import { recordAPI, patientAPI, uploadAPI } from "../services/api";
import Spinner from "./Spinner";
import toast from "react-hot-toast";

const CreateMedicalRecordModal = ({ isOpen, onClose, onSuccess, initialPatientId }) => {
    const [patients, setPatients] = useState([]);
    const [loadingPatients, setLoadingPatients] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        patient: initialPatientId || "",
        diagnosis: "",
        symptoms: "",
        treatmentPlan: "",
        notes: "",
        isConfidential: false,
        vitals: {
            bloodPressure: "120/80",
            heartRate: "72",
            temperature: "98.6",
            oxygenSaturation: "98",
            weight: "70",
            height: "175",
        },
        prescriptions: [
            {
                medicineName: "",
                dosage: "",
                frequency: "Once daily",
                duration: "7 days",
                instructions: "Take after meals",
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

    const handleVitalChange = (field, val) => {
        setFormData((prev) => ({
            ...prev,
            vitals: { ...prev.vitals, [field]: val },
        }));
    };

    const handlePrescriptionChange = (index, field, val) => {
        const updated = [...formData.prescriptions];
        updated[index][field] = val;
        setFormData((prev) => ({ ...prev, prescriptions: updated }));
    };

    const addPrescriptionRow = () => {
        setFormData((prev) => ({
            ...prev,
            prescriptions: [
                ...prev.prescriptions,
                {
                    medicineName: "",
                    dosage: "",
                    frequency: "Twice daily",
                    duration: "5 days",
                    instructions: "Take with plenty of water",
                },
            ],
        }));
    };

    const removePrescriptionRow = (index) => {
        if (formData.prescriptions.length === 1) return;
        setFormData((prev) => ({
            ...prev,
            prescriptions: prev.prescriptions.filter((_, i) => i !== index),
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
        if (!formData.diagnosis.trim()) {
            toast.error("Please enter a diagnosis");
            return;
        }

        // Clean prescriptions
        const validPrescriptions = formData.prescriptions.filter(
            (p) => p.medicineName.trim() !== ""
        );

        setSubmitting(true);
        try {
            await recordAPI.create({
                ...formData,
                prescriptions: validPrescriptions,
                attachments: uploadedFiles,
            });
            toast.success("Medical record & prescription created successfully!");
            onSuccess();
            onClose();
            setUploadedFiles([]);
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to create medical record"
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
                <div className="bg-gradient-to-r from-primary-600 via-primary-700 to-indigo-700 px-6 py-5 text-white flex items-center justify-between flex-shrink-0">
                    <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                            <FileText className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold">New Medical Record & Prescription</h3>
                            <p className="text-xs text-primary-100">
                                Document clinical examination, vitals and medications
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
                    {/* Patient & Diagnosis row */}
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
                            <label className="label-field">Diagnosis / Clinical Impression *</label>
                            <input
                                type="text"
                                placeholder="e.g. Acute Bronchitis, Essential Hypertension"
                                value={formData.diagnosis}
                                onChange={(e) =>
                                    setFormData({ ...formData, diagnosis: e.target.value })
                                }
                                className="input-field"
                                required
                            />
                        </div>
                    </div>

                    {/* Vitals Section */}
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
                        <div className="flex items-center space-x-2">
                            <Activity className="h-4 w-4 text-primary-600" />
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                Patient Vitals
                            </h4>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                            <div>
                                <label className="text-[11px] font-semibold text-slate-500 block mb-1">
                                    BP (mmHg)
                                </label>
                                <input
                                    type="text"
                                    placeholder="120/80"
                                    value={formData.vitals.bloodPressure}
                                    onChange={(e) => handleVitalChange("bloodPressure", e.target.value)}
                                    className="input-field py-1.5 text-xs"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-slate-500 block mb-1">
                                    Heart Rate (bpm)
                                </label>
                                <input
                                    type="text"
                                    placeholder="72"
                                    value={formData.vitals.heartRate}
                                    onChange={(e) => handleVitalChange("heartRate", e.target.value)}
                                    className="input-field py-1.5 text-xs"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-slate-500 block mb-1">
                                    Temp (°F)
                                </label>
                                <input
                                    type="text"
                                    placeholder="98.6"
                                    value={formData.vitals.temperature}
                                    onChange={(e) => handleVitalChange("temperature", e.target.value)}
                                    className="input-field py-1.5 text-xs"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-slate-500 block mb-1">
                                    SpO2 (%)
                                </label>
                                <input
                                    type="text"
                                    placeholder="98"
                                    value={formData.vitals.oxygenSaturation}
                                    onChange={(e) => handleVitalChange("oxygenSaturation", e.target.value)}
                                    className="input-field py-1.5 text-xs"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-slate-500 block mb-1">
                                    Weight (kg)
                                </label>
                                <input
                                    type="text"
                                    placeholder="70"
                                    value={formData.vitals.weight}
                                    onChange={(e) => handleVitalChange("weight", e.target.value)}
                                    className="input-field py-1.5 text-xs"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-slate-500 block mb-1">
                                    Height (cm)
                                </label>
                                <input
                                    type="text"
                                    placeholder="175"
                                    value={formData.vitals.height}
                                    onChange={(e) => handleVitalChange("height", e.target.value)}
                                    className="input-field py-1.5 text-xs"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Symptoms & Treatment Plan */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="label-field">Symptoms Reported</label>
                            <textarea
                                rows={3}
                                placeholder="Patient reports persistent dry cough for 4 days, mild sore throat..."
                                value={formData.symptoms}
                                onChange={(e) =>
                                    setFormData({ ...formData, symptoms: e.target.value })
                                }
                                className="input-field text-xs"
                            />
                        </div>

                        <div>
                            <label className="label-field">Treatment Plan & Recommendations</label>
                            <textarea
                                rows={3}
                                placeholder="Hydration, vocal rest, complete 5-day antibiotic course if symptoms persist..."
                                value={formData.treatmentPlan}
                                onChange={(e) =>
                                    setFormData({ ...formData, treatmentPlan: e.target.value })
                                }
                                className="input-field text-xs"
                            />
                        </div>
                    </div>

                    {/* Prescriptions Dynamic Table */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <Pill className="h-4 w-4 text-emerald-600" />
                                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                    Prescribed Medications
                                </h4>
                            </div>
                            <button
                                type="button"
                                onClick={addPrescriptionRow}
                                className="inline-flex items-center text-xs font-semibold text-primary-600 hover:text-primary-700"
                            >
                                <Plus className="h-3.5 w-3.5 mr-1" />
                                Add Medicine
                            </button>
                        </div>

                        <div className="space-y-2">
                            {formData.prescriptions.map((rx, idx) => (
                                <div
                                    key={idx}
                                    className="grid grid-cols-12 gap-2 items-center p-3 rounded-2xl bg-slate-50 border border-slate-200/80"
                                >
                                    <div className="col-span-12 sm:col-span-4">
                                        <input
                                            type="text"
                                            placeholder="Medicine Name (e.g. Amoxicillin)"
                                            value={rx.medicineName}
                                            onChange={(e) =>
                                                handlePrescriptionChange(idx, "medicineName", e.target.value)
                                            }
                                            className="input-field py-1.5 text-xs"
                                        />
                                    </div>
                                    <div className="col-span-6 sm:col-span-2">
                                        <input
                                            type="text"
                                            placeholder="Dosage (500mg)"
                                            value={rx.dosage}
                                            onChange={(e) =>
                                                handlePrescriptionChange(idx, "dosage", e.target.value)
                                            }
                                            className="input-field py-1.5 text-xs"
                                        />
                                    </div>
                                    <div className="col-span-6 sm:col-span-2">
                                        <input
                                            type="text"
                                            placeholder="Frequency"
                                            value={rx.frequency}
                                            onChange={(e) =>
                                                handlePrescriptionChange(idx, "frequency", e.target.value)
                                            }
                                            className="input-field py-1.5 text-xs"
                                        />
                                    </div>
                                    <div className="col-span-10 sm:col-span-3">
                                        <input
                                            type="text"
                                            placeholder="Duration (7 days)"
                                            value={rx.duration}
                                            onChange={(e) =>
                                                handlePrescriptionChange(idx, "duration", e.target.value)
                                            }
                                            className="input-field py-1.5 text-xs"
                                        />
                                    </div>
                                    <div className="col-span-2 sm:col-span-1 flex justify-center">
                                        <button
                                            type="button"
                                            onClick={() => removePrescriptionRow(idx)}
                                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                                            disabled={formData.prescriptions.length === 1}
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
                            <Paperclip className="h-4 w-4 text-primary-600" />
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                Attach Prescription Images / Documents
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
                                            <div className="h-8 w-8 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center flex-shrink-0">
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
                                                className="p-1.5 text-primary-600 hover:bg-primary-50 rounded-lg"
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
                                id="prescription-file-upload"
                            />
                            <label
                                htmlFor="prescription-file-upload"
                                className={`inline-flex items-center px-4 py-2.5 rounded-xl border-2 border-dashed border-slate-300 hover:border-primary-400 cursor-pointer transition-colors ${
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
                                                : "Upload Prescription / Documents"}
                                        </span>
                                    </>
                                )}
                            </label>
                            <p className="text-[10px] text-slate-400 mt-1 ml-1">
                                Supports: images, PDF, DOC, XLS (max 5MB each)
                            </p>
                        </div>
                    </div>

                    {/* Doctor's Notes */}
                    <div>
                        <label className="label-field">Doctor's Private Clinical Notes</label>
                        <textarea
                            rows={2}
                            placeholder="Follow up in 2 weeks if symptoms don't improve..."
                            value={formData.notes}
                            onChange={(e) =>
                                setFormData({ ...formData, notes: e.target.value })
                            }
                            className="input-field text-xs"
                        />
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
                            className="btn-primary"
                        >
                            {submitting ? (
                                <Spinner size="sm" />
                            ) : (
                                <>
                                    <Stethoscope className="h-4 w-4 mr-2" />
                                    Save Medical Record
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateMedicalRecordModal;
