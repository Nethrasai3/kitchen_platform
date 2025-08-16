import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { useAuth } from "./store/useAuth";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./layouts/DashboardLayout";
// import POS from "./pages/POS";
import PosNavbar from "./components/PosNavbar";

function App() {
  const { user } = useAuth();
  const location = useLocation();
  const publicRoutes = ["/", "/login", "/signup", "/pricing", "/resources"];
  const isPublicRoute = publicRoutes.includes(location.pathname);

  return (
    <div className="min-h-screen">
      {user && !isPublicRoute ? <PosNavbar /> : <Navbar />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/pricing"
          element={
            <div className="min-h-screen bg-[#fff8f0] pt-20 text-center text-[#E31837]">
              Pricing Page (Placeholder)
            </div>
          }
        />
        <Route
          path="/resources"
          element={
            <div className="min-h-screen bg-[#fff8f0] pt-20 text-center text-[#E31837]">
              Resources Page (Placeholder)
            </div>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        {/* <Route
          path="/pos"
          element={
            <ProtectedRoute>
              <POS />
            </ProtectedRoute>
          }
        /> */}
      </Routes>
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

export default function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}
