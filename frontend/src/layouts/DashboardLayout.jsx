import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import {
    HeartPulse,
    LayoutDashboard,
    CalendarDays,
    FileText,
    FlaskConical,
    Users,
    UserCircle,
    Settings,
    Menu,
    X,
    Stethoscope,
    Search,
    Shield,
    Sparkles,
    Calculator,
    Activity,
    Plus,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import NotificationCenter from "../components/NotificationCenter";
import HealthCalculatorModal from "../components/HealthCalculatorModal";
import SymptomCheckerWidget from "../components/SymptomCheckerWidget";

const DashboardLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [calcModalOpen, setCalcModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
    const { user, isPatient, isDoctor, isAdmin, switchRole, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const getInitials = (name) => {
        return name
            ?.split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2) || "U";
    };

    const navItems = [
        {
            name: "Overview",
            path: "/dashboard",
            icon: LayoutDashboard,
            show: true,
        },
        {
            name: "Appointments",
            path: "/appointments",
            icon: CalendarDays,
            show: true,
        },
        {
            name: "Book Appointment",
            path: "/appointments/book",
            icon: Plus,
            show: isPatient,
        },
        {
            name: "Medical Records & Rx",
            path: "/records",
            icon: FileText,
            show: true,
        },
        {
            name: "Diagnostic Labs",
            path: "/labs",
            icon: FlaskConical,
            show: true,
        },
        {
            name: "Digital Pharmacy",
            path: "/pharmacy",
            icon: Sparkles,
            show: true,
        },
        {
            name: "Billing & Invoices",
            path: "/invoices",
            icon: Activity,
            show: true,
        },
        {
            name: "Patients Roster",
            path: "/patients",
            icon: Users,
            show: isDoctor || isAdmin,
        },
        {
            name: "User Management",
            path: "/users",
            icon: Shield,
            show: isAdmin,
        },
        {
            name: "Health Profile",
            path: "/profile",
            icon: UserCircle,
            show: true,
        },
        {
            name: "Settings & Security",
            path: "/settings",
            icon: Settings,
            show: true,
        },
    ];

    const visibleNavItems = navItems.filter((item) => item.show);

    const isActive = (path) => {
        if (path === "/dashboard") {
            return location.pathname === path;
        }
        return location.pathname.startsWith(path);
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;
        const q = searchQuery.toLowerCase();
        if (q.includes("doc") || q.includes("appoint")) navigate("/appointments");
        else if (q.includes("lab") || q.includes("blood") || q.includes("test")) navigate("/labs");
        else if (q.includes("record") || q.includes("rx") || q.includes("med")) navigate("/records");
        else if (q.includes("patient") && (isDoctor || isAdmin)) navigate("/patients");
        else navigate("/doctors");
        setSearchQuery("");
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-primary-500 selection:text-white">
            {/* Mobile sidebar overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-40 lg:hidden animate-fade-in"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 w-64 bg-slate-900 text-slate-300 transform transition-transform duration-300 ease-in-out z-50 lg:translate-x-0 border-r border-slate-800 ${
                    sidebarOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                <div className="flex flex-col h-full">
                    {/* Logo Header */}
                    <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800/80">
                        <Link to="/" className="flex items-center space-x-3 group">
                            <div className="bg-gradient-to-tr from-primary-600 to-indigo-600 rounded-2xl p-2 shadow-md group-hover:scale-105 transition-transform">
                                <HeartPulse className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <span className="text-lg font-bold tracking-tight text-white">
                                    MediCare<span className="text-primary-400">360</span>
                                </span>
                                <span className="block text-[10px] font-semibold tracking-widest text-slate-400 uppercase -mt-0.5">
                                    {isAdmin ? "Admin Portal" : isDoctor ? "Doctor Portal" : "Patient Portal"}
                                </span>
                            </div>
                        </Link>
                        <button
                            className="lg:hidden p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white"
                            onClick={() => setSidebarOpen(false)}
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Quick Role Status Ribbon */}
                    <div className="px-4 py-3 mx-4 mt-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                                <span className="relative flex h-2.5 w-2.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
                                </span>
                                <span className="text-xs font-semibold text-slate-300">
                                    {user?.role?.toUpperCase()}
                                </span>
                            </div>
                            <button
                                onClick={() => setCalcModalOpen(true)}
                                className="text-[11px] font-semibold text-primary-400 hover:text-primary-300 inline-flex items-center"
                                title="Health Metrics Calculator"
                            >
                                <Calculator className="h-3.5 w-3.5 mr-1" />
                                Tools
                            </button>
                        </div>
                        <div className="flex items-center space-x-1.5">
                            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Switch View:</span>
                            <div className="flex items-center space-x-1 flex-1">
                                {["patient", "doctor", "admin"].map((role) => (
                                    <button
                                        key={role}
                                        onClick={() => switchRole(role)}
                                        className={`flex-1 px-2 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                                            user?.role === role
                                                ? "bg-primary-600 text-white shadow-sm"
                                                : "bg-slate-700/50 text-slate-400 hover:text-slate-200 hover:bg-slate-700"
                                        }`}
                                    >
                                        {role === "patient" ? "Patient" : role === "doctor" ? "Doctor" : "Admin"}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
                        {visibleNavItems.map((item) => {
                            const Icon = item.icon;
                            const active = isActive(item.path);
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setSidebarOpen(false)}
                                    className={`flex items-center px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                                        active
                                            ? "bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-md shadow-primary-900/30"
                                            : "text-slate-400 hover:bg-slate-800/70 hover:text-white"
                                    }`}
                                >
                                    <Icon className={`h-4 w-4 mr-3 ${active ? "text-white" : "text-slate-400"}`} />
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* User Profile Card Footer */}
                    <div className="p-4 border-t border-slate-800/80 bg-slate-950/40">
                        <div className="flex items-center space-x-3">
                            <div className="h-10 w-10 rounded-2xl bg-gradient-to-tr from-primary-600 to-indigo-600 flex items-center justify-center text-xs font-bold text-white shadow-sm flex-shrink-0">
                                {getInitials(user?.name)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-bold text-white truncate">
                                    {user?.name}
                                </p>
                                <p className="text-[11px] text-slate-400 truncate capitalize">
                                    {user?.role}
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={() => logout()}
                            className="mt-3 w-full text-left text-[11px] font-semibold text-rose-400 hover:text-rose-300 transition-colors"
                        >
                            Sign Out
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main content wrapper */}
            <div className="lg:pl-64 flex flex-col min-h-screen">
                {/* Top header bar */}
                <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-30 shadow-soft">
                    <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
                        {/* Left Title & Mobile Menu button */}
                        <div className="flex items-center space-x-3">
                            <button
                                className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100"
                                onClick={() => setSidebarOpen(true)}
                            >
                                <Menu className="h-5 w-5" />
                            </button>
                            <div>
                                <h1 className="text-base sm:text-lg font-bold text-slate-900 leading-none">
                                    {visibleNavItems.find((item) => isActive(item.path))?.name || "Dashboard"}
                                </h1>
                            </div>
                        </div>

                        {/* Center Search Bar (Desktop) */}
                        <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center max-w-xs w-full">
                            <div className="relative w-full">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Search appointments, records, labs..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-9 pr-3 py-1.5 bg-slate-100/70 border border-slate-200/80 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                                />
                            </div>
                        </form>

                        {/* Right header actions */}
                        <div className="flex items-center space-x-3">
                            {/* Mobile Search Toggle */}
                            <button
                                className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100"
                                onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
                            >
                                <Search className="h-5 w-5" />
                            </button>

                            {/* Health Calculator quick trigger */}
                            <button
                                onClick={() => setCalcModalOpen(true)}
                                className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                            >
                                <Activity className="h-3.5 w-3.5 mr-1.5 text-primary-600" />
                                Health Tools
                            </button>

                            {/* Public Doctors link */}
                            <Link
                                to="/doctors"
                                className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-xl bg-primary-50 text-xs font-semibold text-primary-700 hover:bg-primary-100 transition-colors"
                            >
                                <Stethoscope className="h-3.5 w-3.5 mr-1.5" />
                                Specialists
                            </Link>

                            {/* Notifications Center Popover */}
                            <NotificationCenter />

                            {/* User Avatar */}
                            <Link
                                to="/profile"
                                className="h-9 w-9 rounded-2xl bg-gradient-to-tr from-primary-600 to-indigo-600 flex items-center justify-center text-xs font-bold text-white shadow-sm hover:ring-2 hover:ring-primary-400/50 transition-all"
                                title="View Health Profile"
                            >
                                {getInitials(user?.name)}
                            </Link>
                        </div>
                    </div>

                    {/* Mobile Search Bar */}
                    {mobileSearchOpen && (
                        <form onSubmit={handleSearchSubmit} className="md:hidden px-4 pb-3">
                            <div className="relative w-full">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Search appointments, records, labs..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-9 pr-3 py-2 bg-slate-100/70 border border-slate-200/80 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                                />
                            </div>
                        </form>
                    )}
                </header>

                {/* Page Content */}
                <main className="p-4 sm:p-6 lg:p-8 flex-1">
                    <Outlet />
                </main>
            </div>

            {/* AI Floating Symptom Assistant */}
            <SymptomCheckerWidget />

            {/* Health Calculator Modal */}
            <HealthCalculatorModal
                isOpen={calcModalOpen}
                onClose={() => setCalcModalOpen(false)}
            />
        </div>
    );
};

export default DashboardLayout;