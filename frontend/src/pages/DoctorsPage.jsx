import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
    Search,
    Star,
    MapPin,
    Clock,
    Stethoscope,
    ShieldCheck,
    Video,
    Calendar,
    ArrowRight,
    SlidersHorizontal,
    Sparkles,
    CheckCircle2,
    Award,
    Filter,
} from "lucide-react";
import { doctorAPI } from "../services/api";
import Spinner from "../components/Spinner";

export const CURATED_DOCTORS = [
    {
        _id: "doc-1",
        name: "Dr. Sarah Johnson",
        email: "sarah@medicare360.com",
        phone: "+1 (555) 0101",
        doctorProfile: {
            specialization: "Cardiology",
            licenseNumber: "MD-CARD-001",
            experience: 15,
            consultationFee: 150,
            availableDays: ["Monday", "Wednesday", "Friday"],
            availableTime: "09:00 AM - 05:00 PM",
            bio: "Board-certified cardiologist with 15 years of experience in interventional cardiology, echocardiography, and preventive cardiovascular care.",
            rating: 4.9,
            totalRatings: 142,
            hospitalAffiliation: "Mount Sinai Hospital & Heart Center",
        },
    },
    {
        _id: "doc-2",
        name: "Dr. Michael Chen",
        email: "michael@medicare360.com",
        phone: "+1 (555) 0102",
        doctorProfile: {
            specialization: "Neurology",
            licenseNumber: "MD-NEUR-002",
            experience: 12,
            consultationFee: 280,
            availableDays: ["Tuesday", "Thursday", "Saturday"],
            availableTime: "10:00 AM - 06:00 PM",
            bio: "Senior neurologist specializing in stroke rehabilitation, migraine therapy, epilepsy management, and neurodegenerative medicine.",
            rating: 4.9,
            totalRatings: 98,
            hospitalAffiliation: "Johns Hopkins Medical Center",
        },
    },
    {
        _id: "doc-3",
        name: "Dr. Emily Rodriguez",
        email: "emily@medicare360.com",
        phone: "+1 (555) 0103",
        doctorProfile: {
            specialization: "Pediatrics",
            licenseNumber: "MD-PED-003",
            experience: 10,
            consultationFee: 120,
            availableDays: ["Monday", "Tuesday", "Thursday", "Friday"],
            availableTime: "08:00 AM - 04:00 PM",
            bio: "Pediatrician dedicated to compassionate neonatal, adolescent development, pediatric immunization, and acute child health.",
            rating: 4.8,
            totalRatings: 168,
            hospitalAffiliation: "Children's National Hospital",
        },
    },
    {
        _id: "doc-4",
        name: "Dr. James Wilson",
        email: "james@medicare360.com",
        phone: "+1 (555) 0104",
        doctorProfile: {
            specialization: "Orthopedics",
            licenseNumber: "MD-ORTH-004",
            experience: 18,
            consultationFee: 300,
            availableDays: ["Wednesday", "Friday", "Saturday"],
            availableTime: "09:00 AM - 05:00 PM",
            bio: "Orthopedic surgeon with expertise in sports injury rehabilitation, arthroscopic joint replacement, and spinal alignment procedures.",
            rating: 4.7,
            totalRatings: 114,
            hospitalAffiliation: "Hospital for Special Surgery (HSS)",
        },
    },
    {
        _id: "doc-5",
        name: "Dr. Priya Sharma",
        email: "priya@medicare360.com",
        phone: "+1 (555) 0105",
        doctorProfile: {
            specialization: "Dermatology",
            licenseNumber: "MD-DERM-005",
            experience: 8,
            consultationFee: 130,
            availableDays: ["Monday", "Wednesday", "Thursday"],
            availableTime: "11:00 AM - 07:00 PM",
            bio: "Consultant dermatologist focused on clinical dermatology, skin cancer dermoscopy screening, eczema therapy, and aesthetic care.",
            rating: 4.9,
            totalRatings: 135,
            hospitalAffiliation: "NYU Langone Health",
        },
    },
    {
        _id: "doc-6",
        name: "Dr. Robert Kim",
        email: "robert@medicare360.com",
        phone: "+1 (555) 0106",
        doctorProfile: {
            specialization: "General Medicine",
            licenseNumber: "MD-GEN-006",
            experience: 20,
            consultationFee: 110,
            availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            availableTime: "08:00 AM - 06:00 PM",
            bio: "Lead primary care physician offering holistic preventive health checks, chronic disease management, and family health wellness.",
            rating: 4.6,
            totalRatings: 215,
            hospitalAffiliation: "Northwestern Memorial Hospital",
        },
    },
    {
        _id: "doc-7",
        name: "Dr. Marcus Vance",
        email: "marcus@medicare360.com",
        phone: "+1 (555) 0107",
        doctorProfile: {
            specialization: "Gastroenterology",
            licenseNumber: "MD-GAST-007",
            experience: 14,
            consultationFee: 210,
            availableDays: ["Tuesday", "Wednesday", "Friday"],
            availableTime: "09:30 AM - 04:30 PM",
            bio: "Gastroenterologist specializing in digestive tract disorders, GERD treatment, endoscopy, liver function, and IBS recovery.",
            rating: 4.8,
            totalRatings: 89,
            hospitalAffiliation: "Stanford Health Care",
        },
    },
    {
        _id: "doc-8",
        name: "Dr. Elena Rostova",
        email: "elena@medicare360.com",
        phone: "+1 (555) 0108",
        doctorProfile: {
            specialization: "Pulmonology",
            licenseNumber: "MD-PULM-008",
            experience: 11,
            consultationFee: 175,
            availableDays: ["Monday", "Thursday", "Saturday"],
            availableTime: "10:00 AM - 05:00 PM",
            bio: "Pulmonologist and critical care physician with expertise in asthma management, COPD therapy, post-viral recovery, and sleep apnea.",
            rating: 4.9,
            totalRatings: 104,
            hospitalAffiliation: "Cleveland Clinic Respiratory Institute",
        },
    },
    {
        _id: "doc-9",
        name: "Dr. David Alpert",
        email: "david@medicare360.com",
        phone: "+1 (555) 0109",
        doctorProfile: {
            specialization: "Psychiatry",
            licenseNumber: "MD-PSYC-009",
            experience: 16,
            consultationFee: 190,
            availableDays: ["Monday", "Tuesday", "Thursday"],
            availableTime: "01:00 PM - 08:00 PM",
            bio: "Psychiatrist and cognitive wellness specialist treating mood disorders, clinical anxiety, stress resilience, and neuro-psychology.",
            rating: 4.8,
            totalRatings: 92,
            hospitalAffiliation: "Columbia University Medical Center",
        },
    },
];

const DoctorsPage = () => {
    const [doctors, setDoctors] = useState(CURATED_DOCTORS);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [specialization, setSpecialization] = useState("All");
    const [sortBy, setSortBy] = useState("rating");

    const allSpecializations = [
        "All",
        "Cardiology",
        "Neurology",
        "Pediatrics",
        "Orthopedics",
        "Dermatology",
        "General Medicine",
        "Gastroenterology",
        "Pulmonology",
        "Psychiatry",
    ];

    useEffect(() => {
        fetchDoctors();
    }, [specialization, sortBy, search]);

    const fetchDoctors = async () => {
        setLoading(true);
        try {
            const params = {};
            if (specialization !== "All") params.specialization = specialization;
            if (search) params.search = search;

            const { data } = await doctorAPI.getAll(params);
            let apiDocs = data.doctors || [];

            let mergedList = apiDocs.length > 0 ? apiDocs : CURATED_DOCTORS;

            // Apply local filter if using curated list or searching
            if (specialization !== "All") {
                mergedList = mergedList.filter(
                    (d) => d.doctorProfile?.specialization?.toLowerCase() === specialization.toLowerCase()
                );
            }

            if (search) {
                const s = search.toLowerCase();
                mergedList = mergedList.filter(
                    (d) =>
                        d.name?.toLowerCase().includes(s) ||
                        d.doctorProfile?.specialization?.toLowerCase().includes(s) ||
                        d.doctorProfile?.bio?.toLowerCase().includes(s) ||
                        d.doctorProfile?.hospitalAffiliation?.toLowerCase().includes(s)
                );
            }

            // Apply sorting
            if (sortBy === "rating") {
                mergedList.sort((a, b) => (b.doctorProfile?.rating || 0) - (a.doctorProfile?.rating || 0));
            } else if (sortBy === "fee_low") {
                mergedList.sort((a, b) => (a.doctorProfile?.consultationFee || 0) - (b.doctorProfile?.consultationFee || 0));
            } else if (sortBy === "experience") {
                mergedList.sort((a, b) => (b.doctorProfile?.experience || 0) - (a.doctorProfile?.experience || 0));
            }

            setDoctors(mergedList);
        } catch (error) {
            console.error("Failed to fetch doctors from API, using curated roster:", error);
            let fallbackList = [...CURATED_DOCTORS];
            if (specialization !== "All") {
                fallbackList = fallbackList.filter(
                    (d) => d.doctorProfile?.specialization?.toLowerCase() === specialization.toLowerCase()
                );
            }
            if (search) {
                const s = search.toLowerCase();
                fallbackList = fallbackList.filter(
                    (d) =>
                        d.name?.toLowerCase().includes(s) ||
                        d.doctorProfile?.specialization?.toLowerCase().includes(s) ||
                        d.doctorProfile?.bio?.toLowerCase().includes(s)
                );
            }
            setDoctors(fallbackList);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchDoctors();
    };

    const getInitials = (name) => {
        return (
            name
                ?.split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
                .slice(0, 2) || "MD"
        );
    };

    return (
        <div className="bg-slate-50 min-h-screen pb-20 space-y-8">
            {/* Header Hero */}
            <section className="relative bg-gradient-to-r from-slate-900 via-primary-950 to-indigo-950 py-16 px-4 sm:px-6 lg:px-8 text-white overflow-hidden shadow-lg">
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40"></div>

                <div className="max-w-6xl mx-auto relative z-10 text-center space-y-4">
                    <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur text-xs font-bold text-primary-200">
                        <ShieldCheck className="h-4 w-4 text-emerald-400" />
                        <span>Board-Certified Clinical Specialists & Physicians</span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
                        Find & Book Verified Medical Doctors
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
                        Access top medical doctors across 10+ specialties. Schedule instant telehealth video consultations or in-clinic reserved visits.
                    </p>

                    {/* Integrated Search Bar */}
                    <form
                        onSubmit={handleSearch}
                        className="max-w-2xl mx-auto pt-4 flex flex-col sm:flex-row gap-2"
                    >
                        <div className="card p-3 bg-white flex-1 flex items-center shadow-lg">
                            <Search className="h-4 w-4 text-slate-400 mr-2 ml-1 flex-shrink-0" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by physician name, specialty, condition, or hospital..."
                                className="w-full bg-transparent text-xs text-slate-900 placeholder-slate-400 focus:outline-none"
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn-primary py-3 px-6 text-xs font-bold shadow-lg flex items-center justify-center space-x-1.5"
                        >
                            <span>Search Directory</span>
                        </button>
                    </form>
                </div>
            </section>

            {/* Filter and Sorting Toolbar */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="card p-4 bg-white border border-slate-100 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                    {/* Specialty Filter Chips */}
                    <div className="flex items-center space-x-2 overflow-x-auto pb-1 max-w-full">
                        {allSpecializations.map((spec) => (
                            <button
                                key={spec}
                                onClick={() => setSpecialization(spec)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                                    specialization === spec
                                        ? "bg-slate-900 text-white shadow-sm"
                                        : "bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100"
                                }`}
                            >
                                {spec}
                            </button>
                        ))}
                    </div>

                    {/* Sorting Dropdown */}
                    <div className="flex items-center space-x-2 flex-shrink-0 border-t md:border-t-0 md:border-l border-slate-100 pt-3 md:pt-0 md:pl-4 justify-between">
                        <div className="flex items-center space-x-1.5 text-xs text-slate-500 font-semibold">
                            <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" />
                            <span>Sort By:</span>
                        </div>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-800 font-bold focus:outline-none cursor-pointer"
                        >
                            <option value="rating">Highest Rated</option>
                            <option value="experience">Most Experienced</option>
                            <option value="fee_low">Lowest Fee First</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Doctors Grid Roster */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-4">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Available Physicians ({doctors.length})
                    </p>
                    <span className="badge badge-green text-[10px]">
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        Live Booking Open
                    </span>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <Spinner size="lg" />
                    </div>
                ) : doctors.length === 0 ? (
                    <div className="card p-12 text-center bg-white border border-slate-100 max-w-lg mx-auto shadow-sm">
                        <Stethoscope className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-base font-bold text-slate-800 mb-1">
                            No Doctors Found
                        </h3>
                        <p className="text-xs text-slate-500 mb-4">
                            We could not find any physicians matching your search parameters.
                        </p>
                        <button
                            onClick={() => {
                                setSearch("");
                                setSpecialization("All");
                            }}
                            className="btn-primary text-xs"
                        >
                            Clear All Filters
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {doctors.map((doctor) => (
                            <Link
                                key={doctor._id}
                                to={`/doctors/${doctor._id}`}
                                className="group relative bg-white rounded-3xl p-6 border border-slate-100 hover:border-primary-200 hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                            >
                                {/* Top gradient accent on hover */}
                                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-500 to-indigo-600 rounded-t-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                <div>
                                    {/* Top Profile Header */}
                                    <div className="flex items-start justify-between gap-3 mb-4">
                                        <div className="flex items-center space-x-3.5">
                                            <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-primary-600 to-indigo-600 flex items-center justify-center text-base font-extrabold text-white shadow-md flex-shrink-0 group-hover:scale-105 transition-transform">
                                                {getInitials(doctor.name)}
                                            </div>
                                            <div>
                                                <div className="flex items-center space-x-1.5">
                                                    <h3 className="font-bold text-sm text-slate-900 group-hover:text-primary-600 transition-colors line-clamp-1">
                                                        {doctor.name}
                                                    </h3>
                                                    <ShieldCheck
                                                        className="h-4 w-4 text-emerald-500 flex-shrink-0"
                                                        title="Verified Board Physician"
                                                    />
                                                </div>
                                                <p className="text-xs font-semibold text-primary-600 mt-0.5">
                                                    {doctor.doctorProfile?.specialization || "General Specialist"}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center bg-amber-50 border border-amber-200/60 px-2 py-1 rounded-xl">
                                            <Star className="h-3.5 w-3.5 text-amber-400 fill-current" />
                                            <span className="ml-1 text-xs font-bold text-amber-800">
                                                {doctor.doctorProfile?.rating?.toFixed(1) || "4.9"}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Doctor Details */}
                                    <div className="space-y-2 mb-4 text-xs text-slate-600">
                                        <div className="flex items-center space-x-2">
                                            <Award className="h-3.5 w-3.5 text-primary-500 flex-shrink-0" />
                                            <span className="truncate text-slate-700 font-medium">
                                                {doctor.doctorProfile?.hospitalAffiliation || "MediCare360 Center"}
                                            </span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Clock className="h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                                            <span>
                                                <strong className="text-slate-800">{doctor.doctorProfile?.experience || 10} years</strong> clinical experience
                                            </span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <MapPin className="h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                                            <span className="truncate">
                                                {doctor.doctorProfile?.availableTime || "Mon - Fri, 09:00 AM - 05:00 PM"}
                                            </span>
                                        </div>
                                        <div className="flex items-center space-x-2 pt-1">
                                            <span className="badge badge-blue text-[10px] flex items-center">
                                                <Video className="h-3 w-3 mr-1" /> Telehealth & Clinic Visit
                                            </span>
                                        </div>
                                    </div>

                                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
                                        {doctor.doctorProfile?.bio}
                                    </p>
                                </div>

                                 {/* Card Footer: Fee & Action */}
                                 <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-2">
                                     <div>
                                         <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                                             Consultation Fee
                                         </span>
                                         <span className="text-base font-extrabold text-slate-900 group-hover:text-primary-600 transition-colors">
                                             ${doctor.doctorProfile?.consultationFee || 75}
                                         </span>
                                     </div>

                                     <span className="btn-primary py-2 px-3.5 text-xs font-bold flex items-center shadow-sm group-hover:shadow-md transition-all">
                                         View Profile
                                         <ArrowRight className="h-3 w-3 ml-1 group-hover:translate-x-0.5 transition-transform" />
                                     </span>
                                 </div>
                             </Link>
                         ))}
                     </div>
                 )}
             </section>
        </div>
    );
};

export default DoctorsPage;