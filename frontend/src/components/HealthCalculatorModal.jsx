import { useState } from "react";
import {
    Activity,
    Calculator,
    Droplets,
    HeartPulse,
    Sparkles,
    X,
    Flame,
    CheckCircle2,
} from "lucide-react";

const HealthCalculatorModal = ({ isOpen, onClose }) => {
    const [tab, setTab] = useState("bmi"); // 'bmi' | 'water' | 'heart'

    // BMI State
    const [height, setHeight] = useState(175); // cm
    const [weight, setWeight] = useState(70); // kg
    const [age, setAge] = useState(28);
    const [gender, setGender] = useState("male");

    // Water State
    const [activityLevel, setActivityLevel] = useState("moderate"); // light, moderate, intense

    // Calculations
    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);

    const getBmiCategory = (bmi) => {
        if (bmi < 18.5) return { label: "Underweight", color: "text-amber-600", badge: "badge-yellow" };
        if (bmi < 24.9) return { label: "Normal Weight (Healthy)", color: "text-emerald-600", badge: "badge-green" };
        if (bmi < 29.9) return { label: "Overweight", color: "text-amber-600", badge: "badge-yellow" };
        return { label: "Obese", color: "text-rose-600", badge: "badge-red" };
    };

    const bmiCat = getBmiCategory(parseFloat(bmiValue));

    // Water intake (kg * 35ml + activity bonus)
    const baseWater = (weight * 0.035).toFixed(1);
    const activityBonus = activityLevel === "intense" ? 0.7 : activityLevel === "moderate" ? 0.4 : 0;
    const totalWater = (parseFloat(baseWater) + activityBonus).toFixed(1);

    // Heart Rate Zones (220 - age)
    const maxHeartRate = 220 - age;
    const fatBurnMin = Math.round(maxHeartRate * 0.6);
    const fatBurnMax = Math.round(maxHeartRate * 0.7);
    const cardioMin = Math.round(maxHeartRate * 0.7);
    const cardioMax = Math.round(maxHeartRate * 0.85);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
            <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 w-full max-w-lg overflow-hidden animate-slide-up my-auto">
                {/* Header */}
                <div className="bg-gradient-to-r from-primary-600 via-primary-700 to-indigo-700 p-5 text-white flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                            <Calculator className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h3 className="font-bold text-base">Health Metrics & Wellness Calculator</h3>
                            <p className="text-xs text-primary-100">
                                Instant assessment for BMI, Hydration & Cardio zones
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-xl hover:bg-white/20 text-white/80 hover:text-white transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="grid grid-cols-3 p-2 bg-slate-50 border-b border-slate-100 text-center">
                    <button
                        onClick={() => setTab("bmi")}
                        className={`py-2 text-xs font-semibold rounded-xl transition-all ${
                            tab === "bmi"
                                ? "bg-white text-primary-600 shadow-sm"
                                : "text-slate-600 hover:text-slate-900"
                        }`}
                    >
                        BMI & Weight
                    </button>
                    <button
                        onClick={() => setTab("water")}
                        className={`py-2 text-xs font-semibold rounded-xl transition-all ${
                            tab === "water"
                                ? "bg-white text-secondary-600 shadow-sm"
                                : "text-slate-600 hover:text-slate-900"
                        }`}
                    >
                        Water Hydration
                    </button>
                    <button
                        onClick={() => setTab("heart")}
                        className={`py-2 text-xs font-semibold rounded-xl transition-all ${
                            tab === "heart"
                                ? "bg-white text-rose-600 shadow-sm"
                                : "text-slate-600 hover:text-slate-900"
                        }`}
                    >
                        Cardio Zones
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-5">
                    {/* Common Inputs */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        <div>
                            <label className="text-[11px] font-semibold uppercase text-slate-500 block mb-1">
                                Height (cm)
                            </label>
                            <input
                                type="number"
                                value={height}
                                onChange={(e) => setHeight(Number(e.target.value))}
                                className="input-field py-1.5 text-xs font-bold"
                            />
                        </div>
                        <div>
                            <label className="text-[11px] font-semibold uppercase text-slate-500 block mb-1">
                                Weight (kg)
                            </label>
                            <input
                                type="number"
                                value={weight}
                                onChange={(e) => setWeight(Number(e.target.value))}
                                className="input-field py-1.5 text-xs font-bold"
                            />
                        </div>
                        <div>
                            <label className="text-[11px] font-semibold uppercase text-slate-500 block mb-1">
                                Age (years)
                            </label>
                            <input
                                type="number"
                                value={age}
                                onChange={(e) => setAge(Number(e.target.value))}
                                className="input-field py-1.5 text-xs font-bold"
                            />
                        </div>
                    </div>

                    {/* Tab 1: BMI */}
                    {tab === "bmi" && (
                        <div className="space-y-4 animate-fade-in">
                            <div className="p-5 rounded-2xl bg-gradient-to-br from-primary-50 to-indigo-50 border border-primary-100 text-center">
                                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Your Body Mass Index (BMI)
                                </span>
                                <div className="text-4xl font-extrabold text-primary-700 my-2">
                                    {bmiValue}
                                </div>
                                <span className={`badge ${bmiCat.badge} text-xs font-bold`}>
                                    {bmiCat.label}
                                </span>
                            </div>

                            <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                                <div className="flex justify-between py-1 border-b border-slate-200/50">
                                    <span>&lt; 18.5: Underweight</span>
                                    <span>18.5 - 24.9: Healthy</span>
                                </div>
                                <div className="flex justify-between py-1 border-b border-slate-200/50">
                                    <span>25.0 - 29.9: Overweight</span>
                                    <span>&ge; 30.0: Obese</span>
                                </div>
                                <p className="text-[11px] text-slate-400 pt-1">
                                    Ideal weight range for your height: {(18.5 * heightInMeters * heightInMeters).toFixed(0)} - {(24.9 * heightInMeters * heightInMeters).toFixed(0)} kg.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Tab 2: Water */}
                    {tab === "water" && (
                        <div className="space-y-4 animate-fade-in">
                            <div>
                                <label className="text-xs font-semibold text-slate-600 block mb-1.5">
                                    Daily Physical Activity Level
                                </label>
                                <div className="grid grid-cols-3 gap-2">
                                    {["light", "moderate", "intense"].map((lvl) => (
                                        <button
                                            key={lvl}
                                            type="button"
                                            onClick={() => setActivityLevel(lvl)}
                                            className={`p-2 text-xs capitalize font-semibold rounded-xl border transition-all ${
                                                activityLevel === lvl
                                                    ? "bg-secondary-50 border-secondary-500 text-secondary-700 shadow-sm"
                                                    : "border-slate-200 text-slate-600 hover:bg-slate-50"
                                            }`}
                                        >
                                            {lvl}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="p-5 rounded-2xl bg-gradient-to-br from-secondary-50 to-teal-50 border border-secondary-100 text-center">
                                <div className="flex items-center justify-center space-x-2 text-secondary-600 mb-1">
                                    <Droplets className="h-5 w-5" />
                                    <span className="text-xs font-bold uppercase tracking-wider">
                                        Recommended Daily Water
                                    </span>
                                </div>
                                <div className="text-4xl font-extrabold text-secondary-700 my-2">
                                    {totalWater} <span className="text-xl font-bold">Liters / day</span>
                                </div>
                                <p className="text-xs text-secondary-800 font-medium">
                                    Equates to approximately {Math.round(totalWater * 4)} glasses (250ml) per day.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Tab 3: Heart Rate */}
                    {tab === "heart" && (
                        <div className="space-y-4 animate-fade-in">
                            <div className="p-4 rounded-2xl bg-gradient-to-br from-rose-50 to-amber-50 border border-rose-100">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-xs font-bold text-rose-700 uppercase tracking-wider">
                                        Max Heart Rate (Estimated)
                                    </span>
                                    <span className="text-lg font-bold text-rose-600">
                                        {maxHeartRate} bpm
                                    </span>
                                </div>

                                <div className="space-y-2">
                                    <div className="p-2.5 bg-white/80 rounded-xl flex items-center justify-between text-xs">
                                        <span className="font-semibold text-amber-700">🔥 Fat Burn Zone (60-70%)</span>
                                        <span className="font-bold text-slate-800">{fatBurnMin} - {fatBurnMax} bpm</span>
                                    </div>
                                    <div className="p-2.5 bg-white/80 rounded-xl flex items-center justify-between text-xs">
                                        <span className="font-semibold text-rose-700">⚡ Cardio Endurance (70-85%)</span>
                                        <span className="font-bold text-slate-800">{cardioMin} - {cardioMax} bpm</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="pt-2 flex justify-end">
                        <button onClick={onClose} className="btn-secondary text-xs px-5 py-2">
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HealthCalculatorModal;
