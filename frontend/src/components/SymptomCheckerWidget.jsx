import { useState } from "react";
import { Link } from "react-router-dom";
import {
    Activity,
    Bot,
    ChevronRight,
    Sparkles,
    Stethoscope,
    AlertCircle,
    CheckCircle2,
    X,
    ArrowRight,
    RefreshCw,
} from "lucide-react";

const symptomsDatabase = [
    {
        category: "Cardiovascular",
        symptom: "Chest pain, palpitations or shortness of breath",
        specialty: "Cardiology",
        urgency: "High",
        guidance: "Immediate assessment recommended. Avoid heavy exertion.",
        specialistDoctor: "Dr. Sarah Johnson",
    },
    {
        category: "Dermatology",
        symptom: "Skin rash, acne, persistent itching or redness",
        specialty: "Dermatology",
        urgency: "Low",
        guidance: "Non-urgent. Keep area clean and hydrated. Avoid scratching.",
        specialistDoctor: "Dr. Emily Rodriguez",
    },
    {
        category: "Orthopedic",
        symptom: "Joint pain, knee swelling, lower back stiffness",
        specialty: "Orthopedics",
        urgency: "Medium",
        guidance: "Rest the joint, apply cold packs, and schedule a physical evaluation.",
        specialistDoctor: "Dr. James Wilson",
    },
    {
        category: "Neurology",
        symptom: "Migraines, frequent headaches or dizziness",
        specialty: "Neurology",
        urgency: "Medium",
        guidance: "Track headache triggers, ensure hydration, and seek specialist evaluation.",
        specialistDoctor: "Dr. Robert Taylor",
    },
    {
        category: "General & Respiratory",
        symptom: "Fever, chronic cough, sore throat or fatigue",
        specialty: "General Medicine",
        urgency: "Medium",
        guidance: "Rest, monitor temperature, hydrate well. Consider viral swab test.",
        specialistDoctor: "Dr. David Kim",
    },
    {
        category: "Pediatrics",
        symptom: "Childhood fever, stomach ache or immunization",
        specialty: "Pediatrics",
        urgency: "Medium",
        guidance: "Consult our pediatric specialists for child-friendly gentle care.",
        specialistDoctor: "Dr. Lisa Anderson",
    },
];

const SymptomCheckerWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedSymptom, setSelectedSymptom] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [step, setStep] = useState("select"); // 'select' | 'result'

    const filtered = symptomsDatabase.filter(
        (item) =>
            item.symptom.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSelect = (item) => {
        setSelectedSymptom(item);
        setStep("result");
    };

    const handleReset = () => {
        setSelectedSymptom(null);
        setStep("select");
        setSearchTerm("");
    };

    return (
        <div className="fixed bottom-36 right-4 sm:bottom-6 sm:right-6 z-50">
            {/* Floating Trigger Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="group flex items-center justify-center w-10 h-10 sm:w-auto sm:h-auto sm:px-4 sm:py-3 sm:space-x-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-full shadow-glow hover:shadow-xl hover:scale-105 transition-all duration-300 active:scale-95"
                >
                    <div className="relative">
                        <Bot className="h-5 w-5 sm:h-5 sm:w-5 animate-pulse" />
                        <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5 sm:h-2.5 sm:w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-2.5 sm:w-2.5 bg-emerald-400"></span>
                        </span>
                    </div>
                    <span className="text-xs sm:text-sm font-semibold tracking-wide hidden sm:inline ml-2">
                        AI Symptom Assistant
                    </span>
                </button>
            )}

            {/* Modal Dialog */}
            {isOpen && (
                <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-4">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
                    <div className="relative w-[calc(100vw-1rem)] sm:w-[380px] bg-white rounded-t-2xl sm:rounded-3xl shadow-2xl border border-slate-100 overflow-hidden animate-slide-up max-h-[85vh] sm:max-h-[80vh] flex flex-col">
                        {/* Header */}
                        <div className="bg-gradient-to-r from-primary-600 via-primary-700 to-indigo-700 p-3 sm:p-5 text-white flex items-center justify-between flex-shrink-0">
                            <div className="flex items-center space-x-2 sm:space-x-3">
                                <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-xl sm:rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center">
                                    <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-amber-300" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm sm:text-base leading-tight">
                                        Smart Symptom Checker
                                    </h3>
                                    <p className="text-[10px] sm:text-xs text-primary-100 mt-0.5 hidden sm:block">
                                        Clinical guidance & specialist matching
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-1.5 rounded-xl hover:bg-white/20 text-white/80 hover:text-white transition-colors"
                            >
                                <X className="h-4 w-4 sm:h-5 sm:w-5" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-3 sm:p-5 overflow-y-auto flex-1">
                            {step === "select" ? (
                                <div className="space-y-3">
                                    <div>
                                        <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                                            What symptoms are you experiencing?
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Search symptoms (e.g. chest, fever, rash)..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="input-field py-2 text-xs"
                                            autoFocus
                                        />
                                    </div>

                                    <div className="text-xs font-medium text-slate-400">
                                        Common health concerns:
                                    </div>

                                    <div className="space-y-2">
                                        {filtered.map((item, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => handleSelect(item)}
                                                className="w-full text-left p-3 rounded-2xl border border-slate-100 bg-slate-50/70 hover:bg-primary-50/70 hover:border-primary-200 transition-all duration-200 flex items-center justify-between group"
                                            >
                                                <div className="flex items-start space-x-2 sm:space-x-3 min-w-0">
                                                    <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-lg sm:rounded-xl bg-white flex items-center justify-center text-primary-600 shadow-sm flex-shrink-0 mt-0.5">
                                                        <Activity className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded-full bg-primary-100/80 text-primary-700">
                                                            {item.category}
                                                        </span>
                                                        <p className="text-[11px] sm:text-xs text-slate-700 mt-1 font-medium line-clamp-2">
                                                            {item.symptom}
                                                        </p>
                                                    </div>
                                                </div>
                                                <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-slate-400 group-hover:text-primary-600 group-hover:translate-x-0.5 transition-all flex-shrink-0 ml-2" />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-3 sm:space-y-4 animate-fade-in">
                                    <div className="p-3 sm:p-4 rounded-2xl bg-slate-50 border border-slate-100">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-[11px] font-bold text-primary-600 uppercase">
                                                {selectedSymptom.category}
                                            </span>
                                            <span
                                                className={`badge text-[11px] font-semibold ${
                                                    selectedSymptom.urgency === "High"
                                                        ? "badge-red"
                                                        : selectedSymptom.urgency === "Medium"
                                                        ? "badge-yellow"
                                                        : "badge-green"
                                                }`}
                                            >
                                                {selectedSymptom.urgency} Urgency
                                            </span>
                                        </div>
                                        <p className="text-xs sm:text-sm font-semibold text-slate-800">
                                            &quot;{selectedSymptom.symptom}&quot;
                                        </p>
                                    </div>

                                    <div className="space-y-2">
                                        <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                            Recommended Care Plan
                                        </h4>
                                        <div className="p-3 sm:p-3.5 bg-emerald-50/80 border border-emerald-100 rounded-2xl flex items-start space-x-2 sm:space-x-3">
                                            <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                                            <p className="text-[11px] sm:text-xs text-emerald-900 leading-relaxed font-medium">
                                                {selectedSymptom.guidance}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="p-3 sm:p-4 rounded-2xl bg-gradient-to-br from-primary-50 to-indigo-50 border border-primary-100">
                                        <div className="flex items-center space-x-2 sm:space-x-3">
                                            <div className="h-9 w-9 sm:h-11 sm:w-11 rounded-xl sm:rounded-2xl bg-primary-600 text-white flex items-center justify-center shadow-md">
                                                <Stethoscope className="h-4 w-4 sm:h-5 sm:w-5" />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-[10px] sm:text-xs text-primary-700 font-semibold uppercase tracking-wider">
                                                    Specialty Recommended
                                                </p>
                                                <p className="text-xs sm:text-sm font-bold text-slate-900">
                                                    {selectedSymptom.specialty}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-2 flex items-center space-x-2">
                                        <button
                                            onClick={handleReset}
                                            className="btn-secondary py-2 px-2.5 sm:px-3 text-[11px] sm:text-xs"
                                            title="Check other symptoms"
                                        >
                                            <RefreshCw className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                                            <span className="hidden sm:inline ml-1">Reset</span>
                                        </button>
                                        <Link
                                            to="/doctors"
                                            onClick={() => setIsOpen(false)}
                                            className="btn-primary py-2 text-[11px] sm:text-xs flex-1"
                                        >
                                            <Stethoscope className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                                            <span className="hidden sm:inline ml-1.5">Book Specialist</span>
                                            <span className="sm:hidden ml-1">Book</span>
                                            <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 ml-1" />
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer disclaimer */}
                        <div className="px-3 sm:px-4 py-2 bg-slate-50 border-t border-slate-100 text-center flex-shrink-0">
                            <p className="text-[10px] sm:text-[11px] text-slate-400">
                                ⚕️ Informational tool only. For emergencies, please dial 911 or visit the nearest ER.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SymptomCheckerWidget;
