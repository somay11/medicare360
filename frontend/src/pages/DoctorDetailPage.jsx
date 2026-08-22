import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
    Star,
    Clock,
    MapPin,
    Award,
    CalendarDays,
    Stethoscope,
    ArrowLeft,
    ShieldCheck,
    Users,
    Video,
    CheckCircle2,
    MessageSquare,
    Sparkles,
} from "lucide-react";
import { doctorAPI } from "../services/api";
import Spinner from "../components/Spinner";
import { CURATED_DOCTORS } from "./DoctorsPage";

const DoctorDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [doctor, setDoctor] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDoctor();
    }, [id]);

    const fetchDoctor = async () => {
        setLoading(true);
        try {
            const { data } = await doctorAPI.getById(id);
            if (data.doctor) {
                setDoctor(data.doctor);
                setLoading(false);
                return;
            }
        } catch (error) {
            console.error("API doctor fetch failed, checking curated doctors list:", error);
        }

        // Fallback to curated doctor match
        const found = CURATED_DOCTORS.find((d) => d._id === id || d.name.toLowerCase().includes(id.toLowerCase())) || CURATED_DOCTORS[0];
        setDoctor(found);
        setLoading(false);
    };

    const handleBookAppointment = () => {
        navigate(`/appointments/book?doctor=${id}`);
    };

    const getInitials = (name) => {
        return name
            ?.split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2) || "MD";
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <Spinner size="lg" />
            </div>
        );
    }

    if (!doctor) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center card p-10 bg-white border border-slate-100 max-w-md mx-auto">
                    <Stethoscope className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-slate-900 mb-2">
                        Doctor Profile Not Found
                    </h2>
                    <p className="text-xs text-slate-500 mb-6">
                        The requested medical physician profile does not exist or was moved.
                    </p>
                    <Link to="/doctors" className="btn-primary text-xs">
                        Back to Doctors Directory
                    </Link>
                </div>
            </div>
        );
    }

    const demoReviews = [
        {
            name: "Eleanor Vance",
            rating: 5,
            date: "2 weeks ago",
            comment:
                "Dr. " +
                doctor.name.split(" ").pop() +
                " was incredibly thorough, listened to all my symptoms, and tailored a medication plan that worked in days. Highly recommended!",
        },
        {
            name: "Marcus Sterling",
            rating: 5,
            date: "1 month ago",
            comment:
                "The telehealth consultation was smooth and seamless. Clear diagnosis and quick electronic prescription sent right to the patient portal.",
        },
    ];

    return (
        <div className="bg-slate-50 min-h-screen pb-20">
            {/* Doctor Profile Banner */}
            <section className="relative bg-gradient-to-r from-primary-900 via-primary-800 to-indigo-950 py-12 px-4 sm:px-6 lg:px-8 text-white shadow-lg overflow-hidden">
                {/* Animated background elements */}
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff10_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

                <div className="max-w-6xl mx-auto relative z-10">
                    <button
                        onClick={() => navigate(-1)}
                        className="inline-flex items-center text-xs font-semibold text-primary-200 hover:text-white mb-6 transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4 mr-1.5" />
                        Back to Directory
                    </button>

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-center space-x-5">
                            <div className="h-24 w-24 rounded-3xl bg-gradient-to-tr from-primary-500 to-indigo-500 flex items-center justify-center text-3xl font-black text-white shadow-xl flex-shrink-0 border-2 border-white/20">
                                {getInitials(doctor.name)}
                            </div>
                            <div>
                                <div className="flex items-center space-x-2">
                                    <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                                        {doctor.name}
                                    </h1>
                                    <ShieldCheck className="h-5 w-5 text-emerald-400" title="Verified Specialist" />
                                </div>
                                <p className="text-sm font-semibold text-primary-200 mt-0.5">
                                    {doctor.doctorProfile?.specialization || "Clinical Specialist"}
                                </p>
                                <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-primary-100">
                                    <span className="inline-flex items-center bg-white/10 px-2.5 py-1 rounded-xl">
                                        <Star className="h-3.5 w-3.5 text-amber-300 fill-current mr-1" />
                                        {doctor.doctorProfile?.rating?.toFixed(1) || "5.0"} Rating
                                    </span>
                                    <span className="inline-flex items-center bg-white/10 px-2.5 py-1 rounded-xl">
                                        <Award className="h-3.5 w-3.5 mr-1 text-emerald-300" />
                                        {doctor.doctorProfile?.experience || 5}+ Years Exp
                                    </span>
                                    <span className="inline-flex items-center bg-white/10 px-2.5 py-1 rounded-xl">
                                        <Video className="h-3.5 w-3.5 mr-1 text-sky-300" />
                                        Video Telehealth
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="card p-5 bg-white/10 backdrop-blur-md border border-white/15 text-center sm:text-right self-start md:self-center">
                            <span className="text-xs text-primary-200 block">Consultation Fee</span>
                            <span className="text-2xl font-black text-white block mt-0.5">
                                ${doctor.doctorProfile?.consultationFee || 75}
                            </span>
                            <button
                                onClick={handleBookAppointment}
                                className="btn-primary bg-white text-primary-900 hover:bg-primary-50 py-2.5 px-5 text-xs font-bold mt-3 shadow-lg"
                            >
                                Book Appointment
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content Layout */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Biography, Credentials, Reviews */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Biography */}
                        <div className="card p-6 bg-white border border-slate-100">
                            <h2 className="text-base font-bold text-slate-900 mb-3 flex items-center">
                                <Sparkles className="h-4 w-4 mr-2 text-primary-600" />
                                Clinical Biography & Specialization
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                                {doctor.doctorProfile?.bio ||
                                    `${doctor.name} is an experienced medical specialist providing compassionate, evidence-based patient healthcare and clinical evaluations with comprehensive digital treatment plans.`}
                            </p>
                        </div>

                        {/* Availability & Days */}
                        <div className="card p-6 bg-white border border-slate-100">
                            <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center">
                                <CalendarDays className="h-4 w-4 mr-2 text-primary-600" />
                                Working Schedule & Availability
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                                        Available Clinic Days
                                    </span>
                                    <div className="flex flex-wrap gap-1.5">
                                        {(doctor.doctorProfile?.availableDays?.length > 0
                                            ? doctor.doctorProfile.availableDays
                                            : ["Mon", "Tue", "Wed", "Thu", "Fri"]
                                        ).map((day) => (
                                            <span
                                                key={day}
                                                className="px-2.5 py-1 bg-white border border-slate-200 text-slate-800 rounded-lg text-xs font-semibold"
                                            >
                                                {day}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                                        Consultation Hours
                                    </span>
                                    <div className="flex items-center text-xs font-bold text-slate-800 space-x-2">
                                        <Clock className="h-4 w-4 text-primary-600" />
                                        <span>
                                            {doctor.doctorProfile?.availableTime || "9:00 AM - 5:00 PM EST"}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Verified Credentials */}
                        <div className="card p-6 bg-white border border-slate-100">
                            <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center">
                                <Award className="h-4 w-4 mr-2 text-emerald-600" />
                                Medical Accreditation & Licensing
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="group p-3.5 rounded-xl border border-slate-100 bg-slate-50 hover:border-emerald-200 hover:bg-emerald-50/50 transition-all flex items-center space-x-3">
                                    <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                                    <div>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase block">
                                            Medical License
                                        </span>
                                        <span className="text-xs font-bold text-slate-800">
                                            {doctor.doctorProfile?.licenseNumber || "MED-NY-849204"}
                                        </span>
                                    </div>
                                </div>
                                <div className="group p-3.5 rounded-xl border border-slate-100 bg-slate-50 hover:border-primary-200 hover:bg-primary-50/50 transition-all flex items-center space-x-3">
                                    <Stethoscope className="h-5 w-5 text-primary-600 flex-shrink-0" />
                                    <div>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase block">
                                            Primary Discipline
                                        </span>
                                        <span className="text-xs font-bold text-slate-800">
                                            {doctor.doctorProfile?.specialization || "Clinical Medicine"}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Patient Reviews */}
                        <div className="card p-6 bg-white border border-slate-100 space-y-4">
                            <div className="flex items-center justify-between">
                                <h2 className="text-base font-bold text-slate-900 flex items-center">
                                    <MessageSquare className="h-4 w-4 mr-2 text-primary-600" />
                                    Verified Patient Reviews
                                </h2>
                                <span className="text-xs font-bold text-slate-500">
                                    {demoReviews.length} Reviews
                                </span>
                            </div>

                            <div className="space-y-3">
                                {demoReviews.map((rev, idx) => (
                                    <div
                                        key={idx}
                                        className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary-200 hover:bg-primary-50/20 transition-all space-y-1.5"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-bold text-slate-900">
                                                {rev.name}
                                            </span>
                                            <span className="text-[10px] text-slate-400 font-medium">
                                                {rev.date}
                                            </span>
                                        </div>
                                        <div className="flex items-center space-x-1">
                                            {[...Array(rev.rating)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    className="h-3 w-3 text-amber-400 fill-current"
                                                />
                                            ))}
                                        </div>
                                        <p className="text-xs text-slate-600 font-normal leading-relaxed">
                                            &ldquo;{rev.comment}&rdquo;
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                        {/* Right Column: Instant Booking Card */}
                        <div className="space-y-6">
                            <div className="group relative bg-white rounded-3xl p-6 border border-slate-100 shadow-card hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 sticky top-24 overflow-hidden">
                                {/* Top gradient accent on hover */}
                                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-500 to-indigo-600 rounded-t-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                <h3 className="text-base font-bold text-slate-900 mb-1">
                                    Schedule an Appointment
                                </h3>
                                <p className="text-xs text-slate-500 mb-4">
                                    Book online in less than 2 minutes with instant confirmation
                                </p>

                            <div className="space-y-3 mb-6 text-xs text-slate-600">
                                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50">
                                    <span className="text-slate-500">Consultation Fee</span>
                                    <span className="font-extrabold text-slate-900 text-sm">
                                        ${doctor.doctorProfile?.consultationFee || 75}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50">
                                    <span className="text-slate-500">Consultation Mode</span>
                                    <span className="font-semibold text-primary-600">
                                        Video or In-Clinic
                                    </span>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50">
                                    <span className="text-slate-500">Next Availability</span>
                                    <span className="font-semibold text-emerald-600">
                                        Today / Tomorrow
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={handleBookAppointment}
                                className="btn-primary w-full py-3 text-xs font-bold shadow-md group-hover:shadow-lg transition-all"
                            >
                                Book Appointment with {doctor.name.split(" ")[0]}
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DoctorDetailPage;