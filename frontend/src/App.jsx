import { Routes, Route, Navigate } from "react-router-dom";

// Layouts
import PublicLayout from "./layouts/PublicLayout";
import DashboardLayout from "./layouts/DashboardLayout";

// Public pages
import LandingPage from "./pages/LandingPage";
import DoctorsPage from "./pages/DoctorsPage";
import DoctorDetailPage from "./pages/DoctorDetailPage";
import PharmacyPage from "./pages/PharmacyPage";
import SymptomCheckerPage from "./pages/SymptomCheckerPage";

// Dashboard pages
import DashboardHome from "./pages/dashboard/DashboardHome";
import AppointmentsPage from "./pages/dashboard/AppointmentsPage";
import BookAppointmentPage from "./pages/dashboard/BookAppointmentPage";
import MedicalRecordsPage from "./pages/dashboard/MedicalRecordsPage";
import LabReportsPage from "./pages/dashboard/LabReportsPage";
import ProfilePage from "./pages/dashboard/ProfilePage";
import PatientsPage from "./pages/dashboard/PatientsPage";
import PatientDetailPage from "./pages/dashboard/PatientDetailPage";
import UsersPage from "./pages/dashboard/UsersPage";
import SettingsPage from "./pages/dashboard/SettingsPage";
import InvoicesPage from "./pages/dashboard/InvoicesPage";

function App() {
    return (
        <Routes>
            {/* Public routes */}
            <Route element={<PublicLayout />}>
                <Route path="/" element={<LandingPage />} />
                <Route path="/doctors" element={<DoctorsPage />} />
                <Route path="/doctors/:id" element={<DoctorDetailPage />} />
                <Route path="/pharmacy" element={<PharmacyPage />} />
                <Route path="/symptom-checker" element={<SymptomCheckerPage />} />
            </Route>

            {/* Dashboard routes */}
            <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<DashboardHome />} />
                <Route path="/appointments" element={<AppointmentsPage />} />
                <Route path="/appointments/book" element={<BookAppointmentPage />} />
                <Route path="/records" element={<MedicalRecordsPage />} />
                <Route path="/labs" element={<LabReportsPage />} />
                <Route path="/invoices" element={<InvoicesPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/patients" element={<PatientsPage />} />
                <Route path="/patients/:id" element={<PatientDetailPage />} />
                <Route path="/users" element={<UsersPage />} />
                <Route path="/settings" element={<SettingsPage />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

export default App;