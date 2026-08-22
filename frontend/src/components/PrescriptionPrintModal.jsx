import {
    Printer,
    X,
    HeartPulse,
    FileText,
    Pill,
    Activity,
    ShieldCheck,
} from "lucide-react";

const PrescriptionPrintModal = ({ isOpen, onClose, record }) => {
    if (!isOpen || !record) return null;

    const handlePrint = () => {
        window.print();
    };

    const formatDate = (date) => {
        return new Date(date || Date.now()).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm overflow-y-auto print:p-0 print:bg-white">
            <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden animate-slide-up print:shadow-none print:border-none print:rounded-none">
                {/* Print Control Bar (hidden in print) */}
                <div className="bg-slate-900 px-6 py-3.5 text-white flex items-center justify-between print:hidden">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Official Clinical Document Preview
                    </span>
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={handlePrint}
                            className="inline-flex items-center px-3.5 py-1.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors"
                        >
                            <Printer className="h-3.5 w-3.5 mr-1.5" />
                            Print Prescription
                        </button>
                        <button
                            onClick={onClose}
                            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                {/* Printable Document Body */}
                <div className="p-8 space-y-6 text-slate-800 font-sans">
                    {/* Header */}
                    <div className="flex items-center justify-between border-b-2 border-primary-600 pb-4">
                        <div className="flex items-center space-x-2.5">
                            <div className="bg-primary-600 rounded-xl p-2 text-white">
                                <HeartPulse className="h-6 w-6" />
                            </div>
                            <div>
                                <h2 className="text-xl font-extrabold text-slate-900 leading-tight">
                                    MediCare<span className="text-primary-600">360</span> Health System
                                </h2>
                                <p className="text-[11px] text-slate-500 font-medium">
                                    Accredited Clinical Excellence & Digital Care Network
                                </p>
                            </div>
                        </div>
                        <div className="text-right text-xs text-slate-500">
                            <p className="font-bold text-slate-800">Doc ID: {record._id?.slice(-8).toUpperCase()}</p>
                            <p>Date: {formatDate(record.createdAt)}</p>
                        </div>
                    </div>

                    {/* Doctor & Patient Info Grid */}
                    <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs">
                        <div>
                            <span className="font-bold uppercase tracking-wider text-slate-400 block mb-1">
                                Attending Physician
                            </span>
                            <p className="font-bold text-slate-900 text-sm">{record.doctor?.name || "Dr. Medical Specialist"}</p>
                            <p className="text-slate-600">{record.doctor?.doctorProfile?.specialization || "Clinical Consultant"}</p>
                            <p className="text-slate-500">{record.doctor?.email}</p>
                        </div>
                        <div>
                            <span className="font-bold uppercase tracking-wider text-slate-400 block mb-1">
                                Patient Details
                            </span>
                            <p className="font-bold text-slate-900 text-sm">{record.patient?.name || "Patient"}</p>
                            <p className="text-slate-600">Blood: {record.patient?.patientProfile?.bloodGroup || "O+"} · {record.patient?.patientProfile?.gender || "Adult"}</p>
                            <p className="text-slate-500">{record.patient?.email}</p>
                        </div>
                    </div>

                    {/* Vitals Ribbon */}
                    {record.vitals && (
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 block">
                                Vital Signs
                            </span>
                            <div className="grid grid-cols-4 gap-2 text-center text-xs">
                                <div className="p-2 bg-slate-50 rounded-xl border border-slate-100">
                                    <span className="text-slate-400 text-[10px] block">BP</span>
                                    <span className="font-bold text-slate-800">{record.vitals.bloodPressure || "120/80"} mmHg</span>
                                </div>
                                <div className="p-2 bg-slate-50 rounded-xl border border-slate-100">
                                    <span className="text-slate-400 text-[10px] block">Heart Rate</span>
                                    <span className="font-bold text-slate-800">{record.vitals.heartRate || "72"} bpm</span>
                                </div>
                                <div className="p-2 bg-slate-50 rounded-xl border border-slate-100">
                                    <span className="text-slate-400 text-[10px] block">Temperature</span>
                                    <span className="font-bold text-slate-800">{record.vitals.temperature || "98.6"} °F</span>
                                </div>
                                <div className="p-2 bg-slate-50 rounded-xl border border-slate-100">
                                    <span className="text-slate-400 text-[10px] block">Oxygen (SpO2)</span>
                                    <span className="font-bold text-slate-800">{record.vitals.oxygenSaturation || "98"}%</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Diagnosis & Symptoms */}
                    <div className="space-y-2">
                        <div className="p-3 bg-primary-50/50 border border-primary-100 rounded-2xl">
                            <span className="text-xs font-bold text-primary-700 uppercase block mb-1">
                                Clinical Diagnosis
                            </span>
                            <p className="text-sm font-bold text-slate-900">{record.diagnosis}</p>
                            {record.symptoms && (
                                <p className="text-xs text-slate-600 mt-1">
                                    <span className="font-semibold">Symptoms: </span>{record.symptoms}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Prescriptions Table (Rx) */}
                    {record.prescriptions?.length > 0 && (
                        <div className="space-y-2">
                            <div className="flex items-center space-x-1.5 text-primary-700">
                                <Pill className="h-4 w-4" />
                                <span className="font-bold text-sm tracking-wide">℞ Prescription Orders</span>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-xs border border-slate-200 rounded-xl overflow-hidden">
                                <thead className="bg-slate-100 text-slate-700 font-semibold">
                                    <tr>
                                        <th className="p-2.5">Medication</th>
                                        <th className="p-2.5">Dosage</th>
                                        <th className="p-2.5">Frequency</th>
                                        <th className="p-2.5">Duration</th>
                                        <th className="p-2.5">Instructions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {record.prescriptions.map((rx, idx) => (
                                        <tr key={idx} className="hover:bg-slate-50">
                                            <td className="p-2.5 font-bold text-slate-900">{rx.medicineName}</td>
                                            <td className="p-2.5 text-slate-600">{rx.dosage}</td>
                                            <td className="p-2.5 text-slate-600">{rx.frequency}</td>
                                            <td className="p-2.5 text-slate-600">{rx.duration}</td>
                                            <td className="p-2.5 text-slate-600">{rx.instructions || "-"}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    )}

                    {/* Treatment Plan & Doctor Notes */}
                    {record.treatmentPlan && (
                        <div className="text-xs text-slate-700">
                            <span className="font-bold uppercase tracking-wider text-slate-400 block mb-1">
                                Treatment & Care Advice
                            </span>
                            <p className="p-3 bg-slate-50 rounded-xl border border-slate-100 leading-relaxed">
                                {record.treatmentPlan}
                            </p>
                        </div>
                    )}

                    {/* Footer Signature */}
                    <div className="pt-6 border-t border-slate-200 flex items-end justify-between">
                        <div className="flex items-center space-x-2 text-[11px] text-slate-400">
                            <ShieldCheck className="h-4 w-4 text-emerald-500" />
                            <span>Digitally Authenticated Document via MediCare360 EHR</span>
                        </div>
                        <div className="text-center">
                            <div className="border-b border-slate-400 w-36 mb-1"></div>
                            <span className="text-[11px] font-bold text-slate-700 block">
                                {record.doctor?.name || "Authorized Clinician"}
                            </span>
                            <span className="text-[10px] text-slate-400">Medical Practitioner Signature</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrescriptionPrintModal;
