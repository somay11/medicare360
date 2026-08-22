import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
    CalendarDays,
    FileText,
    FlaskConical,
    Users,
    Stethoscope,
    TrendingUp,
    Clock,
    CheckCircle2,
    XCircle,
    ArrowRight,
    Plus,
    Activity,
    HeartPulse,
    ShieldCheck,
    Video,
    Sparkles,
    Droplets,
} from "lucide-react";
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    AreaChart,
    Area,
} from "recharts";
import { useAuth } from "../../context/AuthContext";
import {
    appointmentAPI,
    recordAPI,
    labAPI,
    doctorAPI,
    userAPI,
} from "../../services/api";
import Spinner from "../../components/Spinner";
import VideoConsultModal from "../../components/VideoConsultModal";
import toast from "react-hot-toast";

const DashboardHome = () => {
    const { user, isPatient, isDoctor, isAdmin, roleVersion } = useAuth();
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(null);
    const [appointments, setAppointments] = useState([]);
    const [records, setRecords] = useState([]);
    const [labs, setLabs] = useState([]);
    const [activeVideoAppt, setActiveVideoAppt] = useState(null);

    // Quick Vitals Logger State
    const [quickVitals, setQuickVitals] = useState({
        bp: "120/80",
        hr: "72",
        sugar: "95",
        spo2: "99",
    });
    const [loggedVitalsHistory, setLoggedVitalsHistory] = useState([
        { time: "Mon", hr: 70, sugar: 94 },
        { time: "Tue", hr: 72, sugar: 98 },
        { time: "Wed", hr: 74, sugar: 92 },
        { time: "Thu", hr: 69, sugar: 96 },
        { time: "Fri", hr: 72, sugar: 95 },
    ]);

    useEffect(() => {
        fetchDashboardData();
    }, [roleVersion]);

    const fetchDashboardData = async () => {
        setLoading(true);
        try {
            if (isAdmin) {
                const { data } = await userAPI.getDashboardStats();
                setStats(data.stats);
                setAppointments(data.recentAppointments || []);
            } else if (isDoctor) {
                const [statsRes, apptRes, recordRes, labRes] = await Promise.all([
                    doctorAPI.getStats(user._id),
                    appointmentAPI.getMy(),
                    recordAPI.getMy(),
                    labAPI.getMy(),
                ]);
                setStats(statsRes.data.stats);
                setAppointments(apptRes.data.appointments || []);
                setRecords(recordRes.data.records || []);
                setLabs(labRes.data.labReports || []);
            } else {
                const [apptRes, recordRes, labRes] = await Promise.all([
                    appointmentAPI.getMy(),
                    recordAPI.getMy(),
                    labAPI.getMy(),
                ]);
                setAppointments(apptRes.data.appointments || []);
                setRecords(recordRes.data.records || []);
                setLabs(labRes.data.labReports || []);
            }
        } catch (error) {
            console.error("Failed to fetch dashboard data:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogVitals = (e) => {
        e.preventDefault();
        setLoggedVitalsHistory((prev) => [
            ...prev.slice(1),
            { time: "Today", hr: Number(quickVitals.hr) || 72, sugar: Number(quickVitals.sugar) || 95 },
        ]);
        toast.success("Health vitals logged into personal clinical history!");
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
            confirmed: "badge-blue",
            completed: "badge-green",
            cancelled: "badge-red",
            "no-show": "badge-gray",
        };
        return badges[status] || "badge-gray";
    };

    const getInitials = (name) => {
        return name
            ?.split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2) || "U";
    };

    const appointmentStatusData = stats
        ? [
            { name: "Pending", value: stats.pendingAppointments || 0 },
            { name: "Confirmed", value: stats.confirmedAppointments || 0 },
            { name: "Completed", value: stats.completedAppointments || 0 },
            { name: "Cancelled", value: stats.cancelledAppointments || 0 },
        ]
        : [
            { name: "Pending", value: 3 },
            { name: "Confirmed", value: 5 },
            { name: "Completed", value: 12 },
            { name: "Cancelled", value: 1 },
        ];

    const COLORS = ["#f59e0b", "#3b82f6", "#10b981", "#ef4444"];

    if (loading) {
        return (
            <div className="flex justify-center py-20">
                <Spinner size="lg" />
            </div>
        );
    }

    return (
        <div className="space-y-6 max-w-6xl mx-auto">
            {/* Welcome Banner */}
            <div className="relative rounded-3xl bg-gradient-to-r from-primary-700 via-primary-800 to-indigo-900 p-6 sm:p-8 text-white shadow-xl overflow-hidden">
                <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2">
                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-semibold text-primary-100">
                            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                            <span>MediCare360 Digital EHR Portal</span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                            Welcome back, {user?.name?.split(" ")[0]}! 👋
                        </h2>
                        <p className="text-xs sm:text-sm text-primary-100 max-w-xl leading-relaxed">
                            {isPatient && "Manage your health vitals, active prescriptions, and upcoming consultations."}
                            {isDoctor && "Here is your clinical patient roster and upcoming appointment schedule for today."}
                            {isAdmin && "MediCare360 centralized clinical network administration overview."}
                        </p>
                    </div>

                    {isPatient && (
                        <Link
                            to="/appointments/book"
                            className="btn-primary bg-white text-primary-800 hover:bg-primary-50 py-3 px-6 text-xs font-bold self-start md:self-center shadow-lg"
                        >
                            <Plus className="h-4 w-4 mr-1.5" />
                            Book Appointment
                        </Link>
                    )}
                </div>
            </div>

            {/* Stat Cards Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {isAdmin && (
                    <>
                        <StatCard
                            icon={Users}
                            label="Total Patients"
                            value={stats?.totalPatients || 0}
                            color="from-blue-500 to-indigo-600"
                        />
                        <StatCard
                            icon={Stethoscope}
                            label="Total Doctors"
                            value={stats?.totalDoctors || 0}
                            color="from-emerald-500 to-teal-600"
                        />
                        <StatCard
                            icon={CalendarDays}
                            label="Total Consultations"
                            value={stats?.totalAppointments || 0}
                            color="from-purple-500 to-indigo-600"
                        />
                        <StatCard
                            icon={TrendingUp}
                            label="Today's Bookings"
                            value={stats?.todayAppointments || 0}
                            color="from-amber-500 to-orange-600"
                        />
                    </>
                )}

                {isDoctor && (
                    <>
                        <StatCard
                            icon={CalendarDays}
                            label="Consultations"
                            value={stats?.totalAppointments || appointments.length}
                            color="from-blue-500 to-indigo-600"
                        />
                        <StatCard
                            icon={CheckCircle2}
                            label="Completed"
                            value={stats?.completedAppointments || 0}
                            color="from-emerald-500 to-teal-600"
                        />
                        <StatCard
                            icon={Clock}
                            label="Pending Visits"
                            value={stats?.pendingAppointments || 0}
                            color="from-amber-500 to-orange-600"
                        />
                        <StatCard
                            icon={Users}
                            label="Active Patients"
                            value={stats?.totalPatients || 0}
                            color="from-purple-500 to-indigo-600"
                        />
                    </>
                )}

                {isPatient && (
                    <>
                        <StatCard
                            icon={CalendarDays}
                            label="Appointments"
                            value={appointments.length}
                            color="from-blue-500 to-indigo-600"
                        />
                        <StatCard
                            icon={FileText}
                            label="Medical Records & Rx"
                            value={records.length}
                            color="from-emerald-500 to-teal-600"
                        />
                        <StatCard
                            icon={FlaskConical}
                            label="Lab Reports"
                            value={labs.length}
                            color="from-purple-500 to-indigo-600"
                        />
                        <StatCard
                            icon={HeartPulse}
                            label="Health Vitals"
                            value="Normal"
                            color="from-rose-500 to-red-600"
                        />
                    </>
                )}
            </div>

            {/* Quick Vitals Tracker & Health Trends (For Patients) */}
            {isPatient && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Quick Vitals Input Card */}
                    <div className="card p-6 bg-white border border-slate-100">
                        <div className="flex items-center space-x-2 mb-4">
                            <Activity className="h-5 w-5 text-primary-600" />
                            <h3 className="text-sm font-bold text-slate-900">
                                Log Daily Health Vitals
                            </h3>
                        </div>

                        <form onSubmit={handleLogVitals} className="space-y-3">
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase">
                                        Blood Pressure
                                    </label>
                                    <input
                                        type="text"
                                        value={quickVitals.bp}
                                        onChange={(e) =>
                                            setQuickVitals({ ...quickVitals, bp: e.target.value })
                                        }
                                        className="input-field py-1.5 text-xs font-semibold"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase">
                                        Heart Rate (bpm)
                                    </label>
                                    <input
                                        type="text"
                                        value={quickVitals.hr}
                                        onChange={(e) =>
                                            setQuickVitals({ ...quickVitals, hr: e.target.value })
                                        }
                                        className="input-field py-1.5 text-xs font-semibold"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase">
                                        Blood Glucose (mg/dL)
                                    </label>
                                    <input
                                        type="text"
                                        value={quickVitals.sugar}
                                        onChange={(e) =>
                                            setQuickVitals({ ...quickVitals, sugar: e.target.value })
                                        }
                                        className="input-field py-1.5 text-xs font-semibold"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 uppercase">
                                        SpO2 Oxygen (%)
                                    </label>
                                    <input
                                        type="text"
                                        value={quickVitals.spo2}
                                        onChange={(e) =>
                                            setQuickVitals({ ...quickVitals, spo2: e.target.value })
                                        }
                                        className="input-field py-1.5 text-xs font-semibold"
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                className="btn-primary w-full py-2 text-xs font-bold mt-2"
                            >
                                Save Vitals Record
                            </button>
                        </form>
                    </div>

                    {/* Vitals Trend Chart */}
                    <div className="lg:col-span-2 card p-6 bg-white border border-slate-100 flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h3 className="text-sm font-bold text-slate-900">
                                    Weekly Heart Rate & Glucose Trends
                                </h3>
                                <p className="text-xs text-slate-400">
                                    Personal physiological biomarker monitoring
                                </p>
                            </div>
                            <span className="badge badge-green text-[10px]">
                                Optimal Range
                            </span>
                        </div>
                        <div className="h-48 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={loggedVitalsHistory}>
                                    <defs>
                                        <linearGradient id="colorHr" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorSugar" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                    <XAxis dataKey="time" textAnchor="end" tick={{ fontSize: 10 }} />
                                    <YAxis tick={{ fontSize: 10 }} domain={[50, 120]} />
                                    <Tooltip />
                                    <Area
                                        type="monotone"
                                        dataKey="hr"
                                        name="Heart Rate (bpm)"
                                        stroke="#3b82f6"
                                        fillOpacity={1}
                                        fill="url(#colorHr)"
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="sugar"
                                        name="Glucose (mg/dL)"
                                        stroke="#10b981"
                                        fillOpacity={1}
                                        fill="url(#colorSugar)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Center Grid: Appointments Timeline & Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Appointments Timeline */}
                <div className="card p-6 bg-white border border-slate-100">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-base font-bold text-slate-900">
                                Upcoming & Recent Consultations
                            </h3>
                            <p className="text-xs text-slate-400">
                                Direct access to consultation sessions
                            </p>
                        </div>
                        <Link
                            to="/appointments"
                            className="inline-flex items-center text-xs font-bold text-primary-600 hover:text-primary-700"
                        >
                            View All
                            <ArrowRight className="h-3.5 w-3.5 ml-1" />
                        </Link>
                    </div>

                    {appointments.length === 0 ? (
                        <div className="text-center py-10">
                            <CalendarDays className="h-10 w-10 text-slate-300 mx-auto mb-2" />
                            <p className="text-xs text-slate-500 font-medium">No consultations booked yet</p>
                            {isPatient && (
                                <Link
                                    to="/appointments/book"
                                    className="btn-primary text-xs mt-3 inline-flex items-center"
                                >
                                    <Plus className="h-3.5 w-3.5 mr-1" />
                                    Book First Visit
                                </Link>
                            )}
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {appointments.slice(0, 4).map((appointment) => (
                                <div
                                    key={appointment._id}
                                    className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-primary-50/50 transition-colors flex items-center justify-between gap-3"
                                >
                                    <div className="flex items-center space-x-3 min-w-0">
                                        <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-primary-600 to-indigo-600 text-white flex items-center justify-center text-xs font-bold shadow-sm flex-shrink-0">
                                            {isPatient
                                                ? getInitials(appointment.doctor?.name)
                                                : getInitials(appointment.patient?.name)}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-xs font-bold text-slate-900 truncate">
                                                {isPatient
                                                    ? appointment.doctor?.name || "Dr. Specialist"
                                                    : appointment.patient?.name || "Patient"}
                                            </p>
                                            <p className="text-[11px] text-slate-500">
                                                {formatDate(appointment.date)} · {appointment.time}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-2 flex-shrink-0">
                                        {appointment.type === "video" &&
                                            ["confirmed", "pending"].includes(appointment.status) && (
                                                <button
                                                    onClick={() => setActiveVideoAppt(appointment)}
                                                    className="p-1.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-xs"
                                                    title="Join Telehealth Video Call"
                                                >
                                                    <Video className="h-3.5 w-3.5" />
                                                </button>
                                            )}
                                        <span className={`badge ${getStatusBadge(appointment.status)} text-[10px] capitalize`}>
                                            {appointment.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Distribution Chart */}
                <div className="card p-6 bg-white border border-slate-100">
                    <h3 className="text-base font-bold text-slate-900 mb-1">
                        Appointment Status Distribution
                    </h3>
                    <p className="text-xs text-slate-400 mb-4">
                        Overview of confirmed, completed, and pending visits
                    </p>
                    <div className="h-60">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={appointmentStatusData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={55}
                                    outerRadius={85}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {appointmentStatusData.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={COLORS[index % COLORS.length]}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Quick Navigation Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <QuickCard
                    icon={CalendarDays}
                    title="Schedule Consultations"
                    desc="Book with top verified specialist physicians"
                    link={isPatient ? "/appointments/book" : "/appointments"}
                    color="bg-primary-50 text-primary-600"
                />
                <QuickCard
                    icon={FileText}
                    title="Electronic Health Records"
                    desc="View clinical diagnoses & printable prescriptions"
                    link="/records"
                    color="bg-emerald-50 text-emerald-600"
                />
                <QuickCard
                    icon={FlaskConical}
                    title="Diagnostic Pathology Labs"
                    desc="Access official biomarkers & reference values"
                    link="/labs"
                    color="bg-purple-50 text-purple-600"
                />
            </div>

            {/* Video Consult Modal */}
            <VideoConsultModal
                isOpen={!!activeVideoAppt}
                onClose={() => setActiveVideoAppt(null)}
                appointment={activeVideoAppt}
                currentUser={user}
            />
        </div>
    );
};

const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="card p-5 bg-white border border-slate-100 hover:shadow-card transition-all">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</p>
                <p className="text-2xl font-extrabold text-slate-900 mt-1">{value}</p>
            </div>
            <div className={`h-12 w-12 rounded-2xl bg-gradient-to-tr ${color} text-white flex items-center justify-center shadow-md flex-shrink-0`}>
                <Icon className="h-6 w-6" />
            </div>
        </div>
    </div>
);

const QuickCard = ({ icon: Icon, title, desc, link, color }) => (
    <Link
        to={link}
        className="card p-5 bg-white border border-slate-100 hover:shadow-card-hover hover:border-primary-200 transition-all duration-300 group flex items-start space-x-4"
    >
        <div className={`h-11 w-11 rounded-2xl ${color} flex items-center justify-center font-bold shadow-sm flex-shrink-0 group-hover:scale-110 transition-transform`}>
            <Icon className="h-5 w-5" />
        </div>
        <div>
            <h4 className="font-bold text-sm text-slate-900 group-hover:text-primary-600 transition-colors">
                {title}
            </h4>
            <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{desc}</p>
        </div>
    </Link>
);

export default DashboardHome;