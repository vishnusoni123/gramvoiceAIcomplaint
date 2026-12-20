import { Routes, Route } from "react-router-dom";

// Public Pages
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import VerifyOTP from "./pages/auth/VerifyOTP";

// Dashboards
import CitizenDashboard from "./pages/dashboard/CitizenDashboard";
import StaffDashboard from "./pages/dashboard/StaffDashboard";
import AdminDashboard from "./pages/dashboard/AdminDashboard";

// Complaint Pages
import ComplaintList from "./pages/complaints/ComplaintList";
import ComplaintPage from "./pages/complaints/ComplaintPage";
import ComplaintDetails from "./pages/complaints/ComplaintDetails";

// Profile
import Profile from "./pages/profile/Profile";

// Auth
import ProtectedRoute from "./components/common/ProtectedRoute";
import { ROLES } from "./constants/roles";

function App() {
    return (
        <div
            className="
                min-h-screen
                bg-slate-50
                text-slate-900
               
               
                transition-colors
                duration-300
            "
        >
            <Routes>

                {/* ================= PUBLIC ROUTES ================= */}

                <Route path="/" element={<Home />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/verify-otp" element={<VerifyOTP />} />



                {/* ================= CITIZEN ================= */}

                <Route
                    path="/citizen"
                    element={
                        <ProtectedRoute allowedRoles={[ROLES.CITIZEN]}>
                            <CitizenDashboard />
                        </ProtectedRoute>
                    }
                />



                {/* ================= STAFF ================= */}

                <Route
                    path="/staff"
                    element={
                        <ProtectedRoute allowedRoles={[ROLES.STAFF]}>
                            <StaffDashboard />
                        </ProtectedRoute>
                    }
                />



                {/* ================= ADMIN ================= */}

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />



                {/* ================= COMPLAINTS ================= */}

                <Route
                    path="/complaints"
                    element={<ComplaintList />}
                />

                <Route
                    path="/complaint/register"
                    element={<ComplaintPage />}
                />

                <Route
                    path="/complaints/:id"
                    element={<ComplaintDetails />}
                />



                {/* ================= PROFILE ================= */}

                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                ROLES.ADMIN,
                                ROLES.STAFF,
                                ROLES.CITIZEN,
                            ]}
                        >
                            <Profile />
                        </ProtectedRoute>
                    }
                />

            </Routes>
        </div>
    );
}

export default App;