import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import Applications from "./pages/Applications";
import Profile from "./pages/Profile";
import AIChat from "./pages/AIChat";
import Admin from "./pages/Admin";

export default function App() {
  return <Layout><Routes>
    <Route path="/" element={<Navigate to="/jobs" replace />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/jobs" element={<Jobs />} />
    <Route path="/jobs/:jobId" element={<JobDetails />} />
    <Route path="/applications" element={<ProtectedRoute><Applications /></ProtectedRoute>} />
    <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
    <Route path="/ai" element={<AIChat />} />
    <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
    <Route path="*" element={<Navigate to="/jobs" replace />} />
  </Routes></Layout>;
}
