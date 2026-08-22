import { Link, useNavigate } from "react-router-dom";
import {
    HeartPulse,
    CalendarCheck,
    FileText,
    FlaskConical,
    ShieldCheck,
    Clock,
    Users,
    Star,
    ArrowRight,
    Stethoscope,
    Activity,
    Video,
    Search,
    ChevronRight,
    Sparkles,
    CheckCircle2,
    Award,
    PhoneCall,
    Plus,
    Minus,
    Calculator,
    Zap,
    Heart,
} from "lucide-react";
import { useState } from "react";
import HealthCalculatorModal from "../components/HealthCalculatorModal";

const specialties = [
    {
        name: "Cardiology",
        description: "Comprehensive cardiovascular diagnostics, ECG, heart failure & hypertension care.",
        doctors: "14 Specialists",
        icon: Heart,
        color: "from-rose-500 to-red-600",
        lightColor: "bg-rose-50 text-rose-600",
    },
    {
        name: "Dermatology",
        description: "Clinical skin therapy, acne treatments, biopsies & aesthetic medical procedures.",
        doctors: "9 Specialists",
        icon: Sparkles,
        color: "from-amber-500 to-orange-600",
        lightColor: "bg-amber-50 text-amber-600",
    },
    {
        name: "Orthopedics",
        description: "Joint replacements, sports injury rehabilitation, spine & arthroscopic surgery.",
        doctors: "12 Specialists",
        icon: Activity,
        color: "from-blue-500 to-indigo-600",
        lightColor: "bg-blue-50 text-blue-600",
    },
    {
        name: "Neurology",
        description: "Advanced neurological assessments, migraine therapy & cognitive evaluations.",
        doctors: "8 Specialists",
        icon: Zap,
        color: "from-purple-500 to-indigo-600",
        lightColor: "bg-purple-50 text-purple-600",
    },
    {
        name: "Pediatrics",
        description: "Gentle newborn care, developmental screenings & pediatric immunization plans.",
        doctors: "11 Specialists",
        icon: HeartPulse,
        color: "from-emerald-500 to-teal-600",
        lightColor: "bg-emerald-50 text-emerald-600",
    },
    {
        name: "General Medicine",
        description: "Preventative checkups, routine health screenings & chronic illness management.",
        doctors: "18 Specialists",
        icon: Stethoscope,
        color: "from-cyan-500 to-blue-600",
        lightColor: "bg-cyan-50 text-cyan-600",
    },
];

const featuredDoctors = [
    {
        id: "dr-sarah",
        name: "Dr. Sarah Johnson, MD",
        specialty: "Cardiology",
        experience: "15+ Years Exp",
        rating: 4.9,
        reviews: 248,
        fee: "$150",
        hospital: "Metro Health Institute",
        availability: "Available Today",
        initials: "SJ",
    },
    {
        id: "dr-james",
        name: "Dr. James Wilson, MD",
        specialty: "Orthopedic Surgery",
        experience: "12+ Years Exp",
        rating: 4.9,
        reviews: 185,
        fee: "$180",
        hospital: "Orthopedic Center of Excellence",
        availability: "Next Slot: 2:00 PM",
        initials: "JW",
    },
    {
        id: "dr-emily",
        name: "Dr. Emily Rodriguez, MD",
        specialty: "Dermatology",
        experience: "10+ Years Exp",
        rating: 4.8,
        reviews: 312,
        fee: "$130",
        hospital: "DermaCare Specialty Clinic",
        availability: "Video & In-Person",
        initials: "ER",
    },
];

const faqs = [
    {
        q: "How do I book an appointment with a specialist?",
        a: "You can easily browse our network of board-certified specialists on the 'Find Doctors' page, review their credentials and consultation fees, choose a suitable date and time slot, and confirm your booking instantly.",
    },
    {
        q: "Are my electronic medical records (EHR) and lab results secure?",
        a: "Yes! MediCare360 complies strictly with HIPAA and utilizes 256-bit AES encryption. Only authorized physicians and yourself have access to your clinical documents and test reports.",
    },
    {
        q: "Can I consult with doctors remotely through Telehealth?",
        a: "Yes, MediCare360 features built-in HD encrypted video consultations. When booking, simply select 'Video' as your appointment type to receive a digital consult room link.",
    },
    {
        q: "How do I access my prescription medications?",
        a: "After your consultation, your doctor will generate a digital medical record and prescription. You can view, download, or print official prescription slips directly from your 'Medical Records' dashboard.",
    },
];

const LandingPage = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState("");
    const [openFaqIndex, setOpenFaqIndex] = useState(0);
    const [calcModalOpen, setCalcModalOpen] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/doctors?search=${encodeURIComponent(searchQuery)}`);
        } else {
            navigate("/doctors");
        }
    };

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-b from-primary-50/70 via-white to-slate-50 pt-12 pb-20 lg:pt-20 lg:pb-32 overflow-hidden">
                {/* Background decorative glowing orbs */}
                <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-primary-400/15 to-secondary-400/15 blur-3xl -z-10 rounded-full pointer-events-none"></div>
                <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-gradient-to-r from-indigo-400/10 to-primary-400/10 blur-3xl -z-10 rounded-full pointer-events-none animate-pulse"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        {/* Hero Text */}
                        <div className="lg:col-span-7 space-y-6 animate-slide-up">
                            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-primary-100/80 border border-primary-200 text-primary-700 text-xs font-bold tracking-wide">
                                <Sparkles className="h-3.5 w-3.5 text-primary-600" />
                                <span>Top-Tier Healthcare Ecosystem</span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                                Precision Healthcare,{" "}
                                <span className="bg-gradient-to-r from-primary-600 via-primary-700 to-indigo-600 bg-clip-text text-transparent">
                                    Simplified For You.
                                </span>
                            </h1>

                            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                                Connect with top specialist doctors, book instant in-person or video consultations,
                                manage digital medical records, and track lab reports — all in one modern platform.
                            </p>

                            {/* Live Search Bar for Specialists */}
                            <form
                                onSubmit={handleSearch}
                                className="p-2 bg-white rounded-2xl shadow-card border border-slate-200/80 flex flex-col sm:flex-row items-center gap-2 max-w-xl"
                            >
                                <div className="flex items-center flex-1 px-3 w-full">
                                    <Search className="h-5 w-5 text-slate-400 mr-2 flex-shrink-0" />
                                    <input
                                        type="text"
                                        placeholder="Search by condition, specialty, or doctor..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full py-2 bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="btn-primary w-full sm:w-auto py-2.5 px-6 text-sm"
                                >
                                    Find Doctors
                                </button>
                            </form>

                            {/* Quick CTA Buttons */}
                            <div className="flex flex-wrap items-center gap-3 pt-2">
                                <Link to="/doctors" className="btn-primary py-3 px-6 text-sm font-bold animate-pulse-glow">
                                    Find a Doctor
                                    <ArrowRight className="h-4 w-4 ml-2" />
                                </Link>
                                <button
                                    onClick={() => setCalcModalOpen(true)}
                                    className="btn-glass py-3 px-5 text-sm font-bold flex items-center"
                                >
                                    <Calculator className="h-4 w-4 mr-2 text-primary-300" />
                                    Health Calculator
                                </button>
                            </div>

                            {/* Social Proof & Rating Metrics */}
                            <div className="pt-4 flex items-center space-x-6 border-t border-slate-200/60">
                                <div className="flex -space-x-2">
                                    {["SJ", "JW", "ER", "DK"].map((inits, i) => (
                                        <div
                                            key={i}
                                            className="h-9 w-9 rounded-full bg-gradient-to-tr from-primary-600 to-indigo-600 border-2 border-white flex items-center justify-center text-xs font-bold text-white shadow-sm"
                                        >
                                            {inits}
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <div className="flex items-center space-x-1">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className="h-4 w-4 text-amber-400 fill-amber-400"
                                            />
                                        ))}
                                        <span className="text-xs font-bold text-slate-800 ml-1">
                                            4.9 / 5.0
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        Trusted by 10,000+ active patients & 50+ clinics
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Interactive Hero Card Simulation (Col 5) */}
                        <div className="lg:col-span-5 relative">
                            <div className="relative rounded-3xl bg-gradient-to-br from-primary-600 via-primary-700 to-indigo-800 p-6 sm:p-8 text-white shadow-2xl overflow-hidden border border-white/20 animate-fade-in-up">
                                {/* Animated background pulse */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent animate-pulse"></div>
                                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
                                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary-400/20 rounded-full blur-2xl"></div>

                                {/* Floating header info */}
                                <div className="relative z-10 flex items-center justify-between mb-6">
                                    <div className="flex items-center space-x-3">
                                        <div className="h-10 w-10 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                                            <Activity className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold text-primary-100 uppercase tracking-wider">
                                                Live Patient EHR
                                            </p>
                                            <p className="font-bold text-sm">Active Health Status</p>
                                        </div>
                                    </div>
                                    <span className="px-2.5 py-1 bg-emerald-400/20 text-emerald-300 rounded-full text-xs font-bold border border-emerald-400/30 flex items-center">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse"></span>
                                        Normal Vitals
                                    </span>
                                </div>

                                {/* Vitals Cards Grid */}
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
                                        <span className="text-[11px] text-primary-200 block">Heart Rate</span>
                                        <span className="text-xl font-extrabold text-white">72</span>
                                        <span className="text-[10px] text-primary-200 block">bpm</span>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
                                        <span className="text-[11px] text-primary-200 block">Blood Pressure</span>
                                        <span className="text-xl font-extrabold text-white">120/80</span>
                                        <span className="text-[10px] text-primary-200 block">mmHg</span>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
                                        <span className="text-[11px] text-primary-200 block">SpO2 Oxygen</span>
                                        <span className="text-xl font-extrabold text-white">99%</span>
                                        <span className="text-[10px] text-primary-200 block">Optimal</span>
                                    </div>
                                </div>

                                {/* Telehealth Consultation Card preview */}
                                <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/20 mb-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                            <div className="h-11 w-11 rounded-full bg-white text-primary-700 flex items-center justify-center font-bold text-sm shadow-md">
                                                SJ
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm leading-tight">
                                                    Dr. Sarah Johnson, MD
                                                </p>
                                                <p className="text-xs text-primary-200">
                                                    Cardiology · Tomorrow 10:00 AM
                                                </p>
                                            </div>
                                        </div>
                                        <div className="p-2 bg-white/20 rounded-xl">
                                            <Video className="h-5 w-5 text-white" />
                                        </div>
                                    </div>
                                </div>

                                {/* Quick Direct Action CTA inside card */}
                                <Link
                                    to="/appointments/book"
                                    className="w-full block text-center py-3 bg-white hover:bg-primary-50 text-primary-700 font-bold text-xs rounded-xl shadow-md transition-all active:scale-95"
                                >
                                    Book Direct Consultation →
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Platform Live Stats Bar */}
            <section className="bg-slate-900 py-10 text-white border-y border-slate-800 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-900/50 to-indigo-900/50"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
                        <div className="pt-4 md:pt-0 group">
                            <p className="text-3xl sm:text-4xl font-extrabold text-white group-hover:text-primary-400 transition-colors">50+</p>
                            <p className="text-xs text-slate-400 font-medium mt-1">Board Certified Doctors</p>
                        </div>
                        <div className="pt-4 md:pt-0 group">
                            <p className="text-3xl sm:text-4xl font-extrabold text-primary-400 group-hover:text-primary-300 transition-colors">10,000+</p>
                            <p className="text-xs text-slate-400 font-medium mt-1">Satisfied Patients</p>
                        </div>
                        <div className="pt-4 md:pt-0 group">
                            <p className="text-3xl sm:text-4xl font-extrabold text-secondary-400 group-hover:text-secondary-300 transition-colors">25,000+</p>
                            <p className="text-xs text-slate-400 font-medium mt-1">Completed Consultations</p>
                        </div>
                        <div className="pt-4 md:pt-0 group">
                            <p className="text-3xl sm:text-4xl font-extrabold text-amber-400 group-hover:text-amber-300 transition-colors">99.4%</p>
                            <p className="text-xs text-slate-400 font-medium mt-1">Positive Satisfaction Rate</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Medical Specialties Explorer */}
            <section className="py-20 bg-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-primary-50/30 to-transparent"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
                        <div>
                            <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-primary-600 mb-2">
                                <Stethoscope className="h-4 w-4" />
                                <span>Clinical Expertise</span>
                            </div>
                            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                                Explore Medical Specialties
                            </h2>
                            <p className="text-slate-600 text-sm mt-1 max-w-lg">
                                Access certified specialists across multiple disciplines with instant appointment availability.
                            </p>
                        </div>
                        <Link
                            to="/doctors"
                            className="mt-4 md:mt-0 inline-flex items-center text-sm font-bold text-primary-600 hover:text-primary-700 group"
                        >
                            Browse all departments
                            <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {specialties.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.name}
                                    to={`/doctors?specialization=${encodeURIComponent(item.name)}`}
                                    className="group relative bg-white rounded-3xl p-6 border border-slate-100 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                                >
                                    {/* Hover gradient background */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                    <div className="relative z-10">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className={`h-12 w-12 rounded-2xl ${item.lightColor} flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                                                <Icon className="h-6 w-6" />
                                            </div>
                                            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                                                {item.doctors}
                                            </span>
                                        </div>
                                        <h3 className="font-bold text-base text-slate-900 group-hover:text-primary-600 transition-colors">
                                            {item.name}
                                        </h3>
                                        <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs font-semibold text-primary-600 group-hover:text-primary-700">
                                        <span>View Specialist Team</span>
                                        <ArrowRight className="h-3.5 w-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Featured Doctors Section */}
            <section className="py-20 bg-slate-50 border-t border-slate-200/60">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <span className="text-xs font-bold uppercase tracking-wider text-primary-600">
                            Verified Specialists
                        </span>
                        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                            Meet Our Lead Physicians
                        </h2>
                        <p className="text-slate-600 text-sm mt-2">
                            Experienced medical doctors dedicated to providing empathetic, world-class healthcare.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {featuredDoctors.map((doc) => (
                            <div
                                key={doc.id}
                                className="group relative bg-white rounded-3xl p-6 border border-slate-100 hover:border-primary-200 hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 flex flex-col justify-between"
                            >
                                {/* Top gradient accent on hover */}
                                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-500 to-indigo-600 rounded-t-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                <div>
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-primary-600 to-indigo-600 text-white flex items-center justify-center text-base font-bold shadow-md group-hover:scale-105 group-hover:shadow-lg transition-all">
                                            {doc.initials}
                                        </div>
                                        <span className="badge badge-green text-[11px] font-semibold">
                                            {doc.availability}
                                        </span>
                                    </div>

                                    <h3 className="font-bold text-base text-slate-900 group-hover:text-primary-600 transition-colors">
                                        {doc.name}
                                    </h3>
                                    <p className="text-xs font-semibold text-primary-600 mt-0.5">
                                        {doc.specialty}
                                    </p>
                                    <p className="text-xs text-slate-500 mt-1">{doc.hospital}</p>

                                    <div className="flex items-center space-x-3 mt-4 py-2 px-3 bg-slate-50 rounded-xl text-xs group-hover:bg-primary-50 transition-colors">
                                        <div className="flex items-center text-amber-500 font-bold">
                                            <Star className="h-3.5 w-3.5 fill-amber-400 mr-1" />
                                            {doc.rating}
                                        </div>
                                        <span className="text-slate-300">|</span>
                                        <span className="text-slate-600">{doc.experience}</span>
                                        <span className="text-slate-300">|</span>
                                        <span className="font-bold text-slate-900">{doc.fee} / visit</span>
                                    </div>
                                </div>

                                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center space-x-2">
                                    <Link
                                        to="/appointments/book"
                                        className="btn-primary flex-1 py-2.5 text-xs font-bold text-center"
                                    >
                                        Book Consultation
                                    </Link>
                                    <Link
                                        to="/doctors"
                                        className="btn-secondary py-2.5 px-3 text-xs"
                                        title="View Profile"
                                    >
                                        Profile
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Core Features & Workflow */}
            <section className="py-20 bg-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-primary-50/30 to-transparent"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <span className="text-xs font-bold uppercase tracking-wider text-primary-600">
                            Unified Platform
                        </span>
                        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                            Everything You Need Under One Roof
                        </h2>
                        <p className="text-slate-600 text-sm mt-2">
                            End-to-end digital infrastructure for patients, doctors, and clinics.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="group relative bg-slate-50 rounded-3xl p-6 border border-slate-100 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300 space-y-3 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="relative z-10 h-12 w-12 rounded-2xl bg-primary-100 text-primary-600 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                <CalendarCheck className="h-6 w-6" />
                            </div>
                            <h3 className="relative z-10 font-bold text-base text-slate-900 group-hover:text-primary-600 transition-colors">Seamless Appointment Booking</h3>
                            <p className="relative z-10 text-xs text-slate-600 leading-relaxed">
                                Real-time slot management for in-person clinic visits or telehealth video calls with automated reminders.
                            </p>
                        </div>

                        <div className="group relative bg-slate-50 rounded-3xl p-6 border border-slate-100 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300 space-y-3 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="relative z-10 h-12 w-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                <FileText className="h-6 w-6" />
                            </div>
                            <h3 className="relative z-10 font-bold text-base text-slate-900 group-hover:text-emerald-600 transition-colors">Digital EHR & Prescriptions</h3>
                            <p className="relative z-10 text-xs text-slate-600 leading-relaxed">
                                Complete clinical history, diagnoses, vitals records, and downloadable digital prescriptions anytime.
                            </p>
                        </div>

                        <div className="group relative bg-slate-50 rounded-3xl p-6 border border-slate-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 space-y-3 overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="relative z-10 h-12 w-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                <FlaskConical className="h-6 w-6" />
                            </div>
                            <h3 className="relative z-10 font-bold text-base text-slate-900 group-hover:text-indigo-600 transition-colors">Diagnostic Pathology Reports</h3>
                            <p className="relative z-10 text-xs text-slate-600 leading-relaxed">
                                Fast, accessible test results with reference parameter ranges, clinical impressions, and doctor reviews.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Accordion Section */}
            <section className="py-20 bg-slate-50 border-t border-slate-200/60">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <span className="text-xs font-bold uppercase tracking-wider text-primary-600">
                            Got Questions?
                        </span>
                        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-slate-600 text-sm mt-2">
                            Quick answers to common questions about MediCare360.
                        </p>
                    </div>

                    <div className="space-y-3">
                        {faqs.map((faq, idx) => (
                            <div
                                key={idx}
                                className="group bg-white rounded-2xl border border-slate-200/80 hover:border-primary-200 hover:shadow-md transition-all duration-200 overflow-hidden"
                            >
                                <button
                                    onClick={() =>
                                        setOpenFaqIndex(openFaqIndex === idx ? -1 : idx)
                                    }
                                    className="w-full p-5 text-left flex items-center justify-between font-bold text-sm text-slate-900 hover:text-primary-600 transition-colors"
                                >
                                    <span className="pr-4">{faq.q}</span>
                                    <div className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${openFaqIndex === idx ? 'bg-primary-100 text-primary-600 rotate-45' : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'}`}>
                                        {openFaqIndex === idx ? (
                                            <Minus className="h-4 w-4" />
                                        ) : (
                                            <Plus className="h-4 w-4" />
                                        )}
                                    </div>
                                </button>
                                {openFaqIndex === idx && (
                                    <div className="px-5 pb-5 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3 animate-fade-in">
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Health Assessment CTA Banner */}
            <section className="bg-gradient-to-r from-primary-700 via-primary-800 to-indigo-900 py-16 text-white relative overflow-hidden">
                {/* Decorative background elements */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur text-xs font-semibold border border-white/20">
                        <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                        <span>Take Charge of Your Health</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                        Ready for a Better Healthcare Experience?
                    </h2>
                    <p className="text-sm sm:text-base text-primary-100 max-w-xl mx-auto">
                        Sign up today to connect with expert physicians, track clinical results, and schedule priority appointments.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                        <Link to="/doctors" className="btn-primary py-3 px-8 text-sm font-bold animate-pulse-glow">
                            Find a Doctor
                        </Link>
                        <Link to="/appointments/book" className="btn-glass py-3 px-8 text-sm font-bold">
                            Book Appointment
                        </Link>
                    </div>
                </div>
            </section>

            {/* Health Calculator Modal */}
            <HealthCalculatorModal
                isOpen={calcModalOpen}
                onClose={() => setCalcModalOpen(false)}
            />
        </div>
    );
};

export default LandingPage;
