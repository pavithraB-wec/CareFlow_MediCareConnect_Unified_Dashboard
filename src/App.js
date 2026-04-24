import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// ── Patient Contexts ──
import { AuthProvider, useAuth } from './context/AuthContext';
import { HealthProvider } from './context/HealthContext';

// ── Hospital Context ──
import { HospitalAuthProvider, useHospitalAuth } from './context/HospitalAuthContext';

// ── Patient Components ──
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

// ── Hospital Components ──
import HospitalSidebar from './components/HospitalSidebar';

// ── Landing ──
import PortalSelect from './pages/PortalSelect';

// ── Patient Pages ──
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Emergency from './pages/Emergency';
import Appointments from './pages/Appointments';
import MedicalRecords from './pages/MedicalRecords';
import ReportTracking from './pages/ReportTracking';
import Profile from './pages/Profile';

// ── Hospital Pages ──
import HospitalLogin from './pages/hospital/HospitalLogin';
import HospitalDashboard from './pages/hospital/HospitalDashboard';
import HospitalEmergency from './pages/hospital/HospitalEmergency';
import HospitalBeds from './pages/hospital/HospitalBeds';
import HospitalPatients from './pages/hospital/HospitalPatients';
import HospitalAdmissions from './pages/hospital/HospitalAdmissions';
import HospitalPrescriptions from './pages/hospital/HospitalPrescriptions';
import HospitalQRScanner from './pages/hospital/HospitalQRScanner';

// ─────────────────────────────────────────────
// PATIENT LAYOUT WRAPPERS
// ─────────────────────────────────────────────
function PatientAppLayout() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return (
    <div className="mesh-bg flex min-h-screen">
      <Sidebar />
      <div className="flex-1 md:ml-64 flex flex-col">
        <Navbar />
        <main className="flex-1 pb-24 md:pb-0">
          <AnimatePresence mode="wait">
            <Outlet />
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function PatientGuestLayout() {
  const { user } = useAuth();
  if (user) return <Navigate to="/dashboard" replace />;
  return (
    <div className="mesh-bg min-h-screen">
      <AnimatePresence mode="wait">
        <Outlet />
      </AnimatePresence>
    </div>
  );
}

// ─────────────────────────────────────────────
// HOSPITAL LAYOUT WRAPPERS
// ─────────────────────────────────────────────
function HospitalAppLayout() {
  const { doctor } = useHospitalAuth();
  if (!doctor) return <Navigate to="/hospital/login" replace />;
  return (
    <div className="min-h-screen flex" style={{ background: '#060a12' }}>
      <HospitalSidebar />
      <div className="flex-1 md:ml-64 overflow-y-auto" style={{ minHeight: '100vh' }}>
        <AnimatePresence mode="wait">
          <Outlet />
        </AnimatePresence>
      </div>
    </div>
  );
}

function HospitalGuestLayout() {
  const { doctor } = useHospitalAuth();
  if (doctor) return <Navigate to="/hospital/dashboard" replace />;
  return (
    <div className="mesh-bg min-h-screen">
      <AnimatePresence mode="wait">
        <Outlet />
      </AnimatePresence>
    </div>
  );
}

// ─────────────────────────────────────────────
// ROOT APP
// ─────────────────────────────────────────────
export default function App() {
  return (
    <AuthProvider>
      <HealthProvider>
        <HospitalAuthProvider>
          <BrowserRouter>
            <Routes>
              {/* Landing Portal Select */}
              <Route
                path="/"
                element={
                  <div className="mesh-bg min-h-screen">
                    <PortalSelect />
                  </div>
                }
              />

              {/* Patient: Guest Routes */}
              <Route element={<PatientGuestLayout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
              </Route>

              {/* Patient: Protected Routes */}
              <Route element={<PatientAppLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/emergency" element={<Emergency />} />
                <Route path="/appointments" element={<Appointments />} />
                <Route path="/records" element={<MedicalRecords />} />
                <Route path="/reports" element={<ReportTracking />} />
                <Route path="/profile" element={<Profile />} />
              </Route>

              {/* Hospital: Guest Routes */}
              <Route element={<HospitalGuestLayout />}>
                <Route path="/hospital/login" element={<HospitalLogin />} />
              </Route>

              {/* Hospital: Protected Routes */}
              <Route element={<HospitalAppLayout />}>
                <Route path="/hospital/dashboard" element={<HospitalDashboard />} />
                <Route path="/hospital/emergency" element={<HospitalEmergency />} />
                <Route path="/hospital/beds" element={<HospitalBeds />} />
                <Route path="/hospital/patients" element={<HospitalPatients />} />
                <Route path="/hospital/admissions" element={<HospitalAdmissions />} />
                <Route path="/hospital/prescriptions" element={<HospitalPrescriptions />} />
                <Route path="/hospital/qrscanner" element={<HospitalQRScanner />} />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </HospitalAuthProvider>
      </HealthProvider>
    </AuthProvider>
  );
}
