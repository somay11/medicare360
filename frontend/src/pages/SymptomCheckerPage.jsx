import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Sparkles,
    Search,
    AlertTriangle,
    ShieldCheck,
    CheckCircle2,
    Calendar,
    ArrowRight,
    Activity,
    Info,
    RefreshCw,
    HeartPulse,
} from "lucide-react";
import { aiAPI } from "../services/api";
import Spinner from "../components/Spinner";
import toast from "react-hot-toast";

const SymptomCheckerPage = () => {
    const navigate = useNavigate();
    const [symptomsInput, setSymptomsInput] = useState("");
    const [patientAge, setPatientAge] = useState("32");
    const [patientGender, setPatientGender] = useState("female");
    const [duration, setDuration] = useState("2-3 days");
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState(null);

    const popularSymptoms = [
        "Chest tightness & shortness of breath",
        "Persistent dry cough & fever",
        "Throbbing migraine & sensitivity to light",
        "Acid reflux & upper abdominal pain",
        "Knee joint swelling & stiffness",
        "Itchy skin rash & allergic hives",
    ];

    const handleAnalyze = async (e) => {
        if (e) e.preventDefault();
        if (!symptomsInput.trim()) {
            toast.error("Please enter your current symptoms");
            return;
        }

        setAnalyzing(true);
        try {
            const { data } = await aiAPI.checkSymptoms({
                symptoms: symptomsInput,
                patientAge,
                patientGender,
                duration,
            });
            setResult(data.analysis);
            toast.success("Clinical assessment complete");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to analyze symptoms");
        } finally {
            setAnalyzing(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            {/* Header Title Banner */}
            <div className="card p-8 bg-gradient-to-r from-slate-900 via-primary-950 to-indigo-950 text-white rounded-3xl relative overflow-hidden shadow-xl">
                <div className="absolute right-0 top-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="relative z-10 space-y-3">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 text-primary-300 text-xs font-bold border border-white/20">
                        <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                        <span>AI Diagnostic Triage & Specialty Matcher</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                        Smart Health Symptom Assistant
                    </h1>
                    <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
                        Input clinical signs to evaluate potential medical conditions, urgency levels, recommended laboratory panels, and instant specialist booking.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Form: Symptom Entry */}
                <div className="lg:col-span-5 space-y-6">
                    <div className="card p-6 bg-white border border-slate-100 shadow-sm space-y-5">
                        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-2">
                            <Activity className="h-4 w-4 text-primary-600" />
                            <span>1. Describe Your Symptoms</span>
                        </h2>

                        <form onSubmit={handleAnalyze} className="space-y-4">
                            <div>
                                <label className="label-field text-xs">Primary Symptoms & Clinical Signs</label>
                                <textarea
                                    value={symptomsInput}
                                    onChange={(e) => setSymptomsInput(e.target.value)}
                                    rows={4}
                                    placeholder="e.g., Burning chest sensation after meals, radiating pain, occasional cough..."
                                    className="input-field text-xs leading-relaxed"
                                    required
                                />
                            </div>

                            {/* Quick Suggestion Chips */}
                            <div>
                                <span className="text-[11px] font-semibold text-slate-400 block mb-2">Common Inquiries</span>
                                <div className="flex flex-wrap gap-1.5">
                                    {popularSymptoms.map((sym) => (
                                        <button
                                            key={sym}
                                            type="button"
                                            onClick={() => setSymptomsInput(sym)}
                                            className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 hover:bg-primary-50 hover:border-primary-300 hover:text-primary-700 text-[11px] font-medium transition-colors text-left"
                                        >
                                            {sym}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Patient Demographics */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-100">
                                <div>
                                    <label className="label-field text-[10px]">Age</label>
                                    <input
                                        type="number"
                                        value={patientAge}
                                        onChange={(e) => setPatientAge(e.target.value)}
                                        className="input-field text-xs"
                                        min="1"
                                        max="120"
                                    />
                                </div>
                                <div>
                                    <label className="label-field text-[10px]">Gender</label>
                                    <select
                                        value={patientGender}
                                        onChange={(e) => setPatientGender(e.target.value)}
                                        className="input-field text-xs"
                                    >
                                        <option value="female">Female</option>
                                        <option value="male">Male</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="label-field text-[10px]">Duration</label>
                                    <select
                                        value={duration}
                                        onChange={(e) => setDuration(e.target.value)}
                                        className="input-field text-xs"
                                    >
                                        <option value="< 24 hours">{"< 24 hours"}</option>
                                        <option value="2-3 days">2-3 days</option>
                                        <option value="1-2 weeks">1-2 weeks</option>
                                        <option value="> 1 month">{"> 1 month"}</option>
                                    </select>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={analyzing}
                                className="btn-primary w-full py-3 text-xs font-bold shadow-md flex items-center justify-center space-x-2"
                            >
                                {analyzing ? (
                                    <Spinner size="sm" />
                                ) : (
                                    <>
                                        <Sparkles className="h-4 w-4 text-amber-300" />
                                        <span>Run Clinical AI Triage</span>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    <div className="card p-4 bg-amber-50 border border-amber-200/60 rounded-2xl flex items-start space-x-3 text-xs text-amber-800">
                        <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="font-bold">Medical Disclaimer</p>
                            <p className="mt-0.5 text-amber-700 text-[11px] leading-relaxed">
                                This automated triage tool is for informational health planning only. If you are experiencing severe emergencies, dial 911 immediately.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Area: Analysis Results */}
                <div className="lg:col-span-7">
                    {!result ? (
                        <div className="card p-12 text-center bg-white border border-slate-100 shadow-sm flex flex-col items-center justify-center min-h-[420px] space-y-4">
                            <div className="h-16 w-16 rounded-3xl bg-gradient-to-tr from-primary-100 to-indigo-100 text-primary-600 flex items-center justify-center">
                                <HeartPulse className="h-8 w-8" />
                            </div>
                            <h3 className="text-base font-bold text-slate-800">No Assessment Active</h3>
                            <p className="text-xs text-slate-500 max-w-md">
                                Enter your symptoms on the left and click "Run Clinical AI Triage" to view matched specialties, potential conditions, and clinical recommendations.
                            </p>
                        </div>
                    ) : (
                        <div className="card p-6 sm:p-8 bg-white border border-slate-100 shadow-sm space-y-6">
                            {/* Urgency & Specialty Header */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-5">
                                <div>
                                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Recommended Medical Specialty</span>
                                    <h3 className="text-xl font-black text-slate-900 mt-0.5">{result.recommendedSpecialty}</h3>
                                </div>
                                <span className={`badge ${
                                    result.urgencyLevel === "emergency"
                                        ? "badge-red"
                                        : result.urgencyLevel === "moderate"
                                        ? "badge-yellow"
                                        : "badge-green"
                                } text-xs px-3 py-1 font-bold uppercase`}>
                                    {result.urgency}
                                </span>
                            </div>

                            {/* Potential Conditions */}
                            <div className="space-y-3">
                                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Potential Clinical Indications</h4>
                                <div className="space-y-2.5">
                                    {result.possibleConditions?.map((cond, idx) => (
                                        <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary-200 hover:bg-primary-50/30 transition-all space-y-1">
                                            <div className="flex items-center justify-between">
                                                <span className="font-bold text-xs text-slate-900">{cond.name}</span>
                                                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-primary-100 text-primary-700">
                                                    {cond.confidence} Match
                                                </span>
                                            </div>
                                            <p className="text-[11px] text-slate-500 leading-relaxed">{cond.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Recommended Actions */}
                            <div className="space-y-3">
                                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Clinical Guidance & Action Steps</h4>
                                <ul className="space-y-2 text-xs text-slate-700">
                                    {result.recommendedActions?.map((act, idx) => (
                                        <li key={idx} className="flex items-start space-x-2">
                                            <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                                            <span>{act}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Suggested Laboratory Panels */}
                            {result.suggestedLabTests?.length > 0 && (
                                <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-50 to-primary-50 border border-indigo-100 space-y-2">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">Suggested Diagnostic Tests</span>
                                    <div className="flex flex-wrap gap-1.5">
                                        {result.suggestedLabTests.map((t, idx) => (
                                            <span key={idx} className="bg-white px-2.5 py-1 rounded-lg text-xs font-bold text-indigo-900 border border-indigo-200/60 shadow-sm">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Direct Booking CTA */}
                            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                                <button
                                    onClick={() => setResult(null)}
                                    className="btn-secondary py-2.5 px-4 text-xs font-bold"
                                >
                                    Reset Analysis
                                </button>
                                <button
                                    onClick={() => navigate("/doctors")}
                                    className="btn-primary py-2.5 px-6 text-xs font-bold flex items-center space-x-2 shadow-md"
                                >
                                    <Calendar className="h-4 w-4" />
                                    <span>Consult a {result.recommendedSpecialty} Doctor</span>
                                    <ArrowRight className="h-4 w-4 ml-1" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SymptomCheckerPage;
