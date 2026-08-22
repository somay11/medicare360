import { Outlet, Link, useLocation } from "react-router-dom";
import {
    HeartPulse,
    Menu,
    X,
    LayoutDashboard,
    Stethoscope,
    PhoneCall,
    Calculator,
    ChevronDown,
    Shield,
    Sparkles,
} from "lucide-react";
import { useState } from "react";
import SymptomCheckerWidget from "../components/SymptomCheckerWidget";
import HealthCalculatorModal from "../components/HealthCalculatorModal";
import NotificationCenter from "../components/NotificationCenter";
import PolicyModal from "../components/PolicyModal";

const PublicLayout = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [calcModalOpen, setCalcModalOpen] = useState(false);
    const [policyModal, setPolicyModal] = useState({ open: false, type: null });
    const location = useLocation();

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Find Doctors", path: "/doctors" },
        { name: "Digital Pharmacy", path: "/pharmacy" },
        { name: "AI Symptom Triage", path: "/symptom-checker" },
    ];

    const getInitials = (name) => {
        return name
            ?.split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2) || "U";
    };

    return (
        <div className="bg-slate-50 text-slate-900 selection:bg-primary-500 selection:text-white min-h-screen flex flex-col">
            {/* Top Announcement & Emergency Bar */}
            <div className="bg-gradient-to-r from-slate-900 via-primary-950 to-slate-900 text-white text-xs py-2 px-4 sm:px-8 flex justify-between items-center border-b border-white/10">
                <div className="flex items-center space-x-3">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-semibold text-[10px] uppercase tracking-wider">
                        24/7 Hotline
                    </span>
                    <span className="hidden sm:inline text-slate-300">
                        Immediate medical assistance & telemedicine hotline:
                    </span>
                    <a
                        href="tel:18005550199"
                        className="font-bold text-white hover:text-primary-300 transition-colors inline-flex items-center"
                    >
                        <PhoneCall className="h-3 w-3 mr-1 text-rose-400" />
                        +1 (800) 555-0199
                    </a>
                </div>
                <div className="flex items-center space-x-4">
                    <button
                        onClick={() => setCalcModalOpen(true)}
                        className="hover:text-primary-300 transition-colors inline-flex items-center text-[11px] font-semibold text-slate-300"
                    >
                        <Calculator className="h-3.5 w-3.5 mr-1 text-primary-400" />
                        Health Assessment
                    </button>
                    <span className="hidden md:inline text-slate-500">|</span>
                    <div className="hidden md:flex items-center space-x-1 text-[11px] text-emerald-400 font-medium">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span>Clinical Network Active</span>
                    </div>
                </div>
            </div>

            {/* Navbar */}
            <nav className="bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-40 shadow-soft">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo */}
                        <Link to="/" className="flex items-center space-x-3 group">
                            <div className="bg-gradient-to-tr from-primary-600 to-indigo-600 rounded-2xl p-2 shadow-md group-hover:shadow-glow transition-all duration-300 group-hover:scale-105">
                                <HeartPulse className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <span className="text-xl font-extrabold tracking-tight text-slate-900">
                                    MediCare<span className="text-primary-600">360</span>
                                </span>
                                <span className="hidden sm:block text-[10px] font-semibold uppercase tracking-widest text-slate-400 -mt-1">
                                    Next-Gen Health
                                </span>
                            </div>
                        </Link>

                        {/* Desktop Nav Links */}
                        <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
                            {navLinks.map((link) => {
                                const active = location.pathname === link.path;
                                return (
                                    <Link
                                        key={link.path}
                                        to={link.path}
                                        className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                                            active
                                                ? "bg-primary-50 text-primary-700"
                                                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                                        }`}
                                    >
                                        {link.name}
                                    </Link>
                                );
                            })}
                            <button
                                onClick={() => setCalcModalOpen(true)}
                                className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all flex items-center"
                            >
                                <Calculator className="h-4 w-4 mr-1.5 text-primary-500" />
                                Health Calculator
                            </button>
                        </div>

                        {/* User Actions */}
                        <div className="hidden md:flex items-center space-x-3">
                            <Link
                                to="/doctors"
                                className="btn-primary py-2 px-4 text-xs font-bold"
                            >
                                Find Doctors
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="flex items-center md:hidden space-x-2">
                            <NotificationCenter />
                            <button
                                className="p-2 rounded-xl text-slate-700 hover:bg-slate-100"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            >
                                {mobileMenuOpen ? (
                                    <X className="h-6 w-6" />
                                ) : (
                                    <Menu className="h-6 w-6" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Dropdown */}
                {mobileMenuOpen && (
                    <div className="md:hidden bg-white border-t border-slate-100 px-4 py-5 space-y-3 animate-slide-up shadow-lg">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className="block px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-primary-600"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <button
                            onClick={() => {
                                setCalcModalOpen(true);
                                setMobileMenuOpen(false);
                            }}
                            className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 flex items-center"
                        >
                            <Calculator className="h-4 w-4 mr-2 text-primary-500" />
                            Health Calculator
                        </button>
                        <div className="pt-3 border-t border-slate-100 space-y-2">
                            <Link
                                to="/doctors"
                                className="block btn-primary w-full text-center py-2.5 text-sm"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Find Doctors
                            </Link>
                        </div>
                    </div>
                )}
            </nav>

            {/* Page Body */}
            <main className="flex-1 w-full pb-24 sm:pb-0">
                <Outlet />
            </main>

            {/* AI Floating Symptom Assistant */}
            <SymptomCheckerWidget />

            {/* Health Calculator Modal */}
            <HealthCalculatorModal
                isOpen={calcModalOpen}
                onClose={() => setCalcModalOpen(false)}
            />

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pb-24 sm:pb-0">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-10">
                        <div className="col-span-1 md:col-span-2 space-y-4">
                            <div className="flex items-center space-x-3">
                                <div className="bg-gradient-to-tr from-primary-600 to-indigo-600 rounded-2xl p-2 shadow-md">
                                    <HeartPulse className="h-6 w-6 text-white" />
                                </div>
                                <span className="text-xl font-extrabold tracking-tight text-white">
                                    MediCare<span className="text-primary-400">360</span>
                                </span>
                            </div>
                            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
                                MediCare360 is an enterprise healthcare management ecosystem.
                                We unite patient care, EHR records, diagnostic pathology labs, and
                                instant specialist consultations into one cohesive platform.
                            </p>
                            <div className="flex flex-wrap items-center space-x-3 pt-2">
                                <span className="badge badge-green text-xs font-semibold">
                                    🔒 HIPAA Compliant
                                </span>
                                <span className="badge badge-blue text-xs font-semibold">
                                    ⚡ 256-Bit Encrypted
                                </span>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
                                Quick Navigation
                            </h3>
                            <ul className="space-y-2.5 text-sm">
                                <li>
                                    <Link to="/" className="hover:text-primary-400 transition-colors">
                                        Home Overview
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/doctors" className="hover:text-primary-400 transition-colors">
                                        Find Specialist Doctors
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/pharmacy" className="hover:text-primary-400 transition-colors">
                                        Digital Pharmacy
                                    </Link>
                                </li>
                                <li>
                                    <button
                                        onClick={() => setCalcModalOpen(true)}
                                        className="hover:text-primary-400 transition-colors"
                                    >
                                        Health Assessment Tool
                                    </button>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
                                Clinical Support
                            </h3>
                            <ul className="space-y-2 text-sm text-slate-400">
                                <li>Medical Plaza, 750 Health Blvd</li>
                                <li>New York, NY 10001</li>
                                <li className="text-white font-semibold pt-1">
                                    Emergency: +1 (800) 555-0199
                                </li>
                                <li>support@medicare360.com</li>
                            </ul>
                        </div>
                    </div>

                    <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-3 sm:gap-4">
                        <p>© {new Date().getFullYear()} MediCare360 Inc. All rights reserved.</p>
                        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                            <button
                                onClick={() => setPolicyModal({ open: true, type: "privacy" })}
                                className="hover:text-primary-400 transition-colors"
                            >
                                Privacy Policy
                            </button>
                            <button
                                onClick={() => setPolicyModal({ open: true, type: "terms" })}
                                className="hover:text-primary-400 transition-colors"
                            >
                                Terms of Service
                            </button>
                            <button
                                onClick={() => setPolicyModal({ open: true, type: "governance" })}
                                className="hover:text-primary-400 transition-colors"
                            >
                                Clinical Governance
                            </button>
                        </div>
                    </div>
                </div>
            </footer>

            <PolicyModal
                isOpen={policyModal.open}
                onClose={() => setPolicyModal({ open: false, type: null })}
                title={
                    policyModal.type === "privacy"
                        ? "Privacy Policy"
                        : policyModal.type === "terms"
                        ? "Terms of Service"
                        : policyModal.type === "governance"
                        ? "Clinical Governance"
                        : "Policy"
                }
            >
                {policyModal.type === "privacy" && (
                    <div className="space-y-4">
                        <p>
                            MediCare360 is committed to protecting your personal health information and privacy. This policy outlines how we collect, use, disclose, and safeguard your data in compliance with HIPAA and other applicable regulations.
                        </p>
                        <h4 className="font-bold text-slate-900">Information We Collect</h4>
                        <p>
                            We collect personal information such as your name, email, phone number, medical history, appointment records, lab results, and billing information to provide and improve our healthcare services.
                        </p>
                        <h4 className="font-bold text-slate-900">How We Use Your Information</h4>
                        <p>
                            Your data is used to facilitate appointments, maintain electronic health records, process billing, communicate test results, and improve clinical outcomes. We do not sell or rent your personal health information to third parties.
                        </p>
                        <h4 className="font-bold text-slate-900">Data Security</h4>
                        <p>
                            We employ industry-standard encryption (AES-256 at rest, TLS 1.3 in transit), access controls, and regular security audits to protect your sensitive health data from unauthorized access or disclosure.
                        </p>
                        <h4 className="font-bold text-slate-900">Your Rights</h4>
                        <p>
                            You have the right to access, correct, or request deletion of your personal data. You may also opt out of non-essential communications at any time by updating your notification preferences in your account settings.
                        </p>
                    </div>
                )}

                {policyModal.type === "terms" && (
                    <div className="space-y-4">
                        <p>
                            By accessing or using MediCare360, you agree to be bound by these Terms of Service. Please read them carefully before using our platform.
                        </p>
                        <h4 className="font-bold text-slate-900">Acceptance of Terms</h4>
                        <p>
                            You must be at least 18 years old and legally capable of entering into a contract to use this service. By creating an account or using any part of the platform, you agree to comply with and be bound by these terms.
                        </p>
                        <h4 className="font-bold text-slate-900">Use of Service</h4>
                        <p>
                            MediCare360 provides a digital healthcare management platform for scheduling appointments, accessing medical records, and consulting with licensed physicians. The service is not intended for emergency medical situations. If you are experiencing a medical emergency, call your local emergency services immediately.
                        </p>
                        <h4 className="font-bold text-slate-900">User Accounts</h4>
                        <p>
                            You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.
                        </p>
                        <h4 className="font-bold text-slate-900">Limitation of Liability</h4>
                        <p>
                            MediCare360 provides information and connectivity tools but does not provide medical advice, diagnosis, or treatment. Always seek the advice of a qualified health provider with any questions regarding a medical condition.
                        </p>
                    </div>
                )}

                {policyModal.type === "governance" && (
                    <div className="space-y-4">
                        <p>
                            MediCare360 maintains rigorous clinical governance standards to ensure patient safety, data integrity, and compliance with healthcare regulations.
                        </p>
                        <h4 className="font-bold text-slate-900">Clinical Oversight</h4>
                        <p>
                            All healthcare providers on our platform are licensed, board-certified professionals who undergo continuous credentialing verification. Our Clinical Review Board audits practitioner performance, patient outcomes, and adherence to evidence-based care protocols.
                        </p>
                        <h4 className="font-bold text-slate-900">Quality Assurance</h4>
                        <p>
                            We implement structured quality improvement programs including peer review, incident reporting, and patient satisfaction surveys. Electronic health records undergo periodic accuracy audits and are maintained in accordance with national EHR standards.
                        </p>
                        <h4 className="font-bold text-slate-900">Regulatory Compliance</h4>
                        <p>
                            MediCare360 complies with HIPAA, HITECH, CMS, and state-specific healthcare regulations. Regular third-party security assessments, penetration testing, and compliance audits are conducted annually.
                        </p>
                        <h4 className="font-bold text-slate-900">Ethics &amp; Patient Rights</h4>
                        <p>
                            We uphold the highest ethical standards in patient care, informed consent, and data privacy. Patients have the right to access their records, request amendments, and file grievances through our Patient Advocacy department.
                        </p>
                    </div>
                )}
            </PolicyModal>
        </div>
    );
};

export default PublicLayout;