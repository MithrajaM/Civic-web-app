import { Routes, Route } from "react-router-dom";
import AdminDashboard from "./pages/AdminDashboard";
import HomePage from "./pages/HomePage";

// Complaint-related pages
import AllComplaintsPage from "./pages/AllComplaintsPage";
import PendingComplaintsPage from "./pages/PendingComplaintsPage";
import ResolvedComplaintsPage from "./pages/ResolvedComplaintsPage";

function App() {
  return (
    <Routes>
      {/* Main pages */}
      <Route path="/" element={<HomePage />} />
      <Route path="/admin" element={<AdminDashboard />} />

      {/* Complaint-related pages */}
      <Route path="/complaints/all" element={<AllComplaintsPage />} />
      <Route path="/complaints/pending" element={<PendingComplaintsPage />} />
      <Route path="/complaints/resolved" element={<ResolvedComplaintsPage />} />
    </Routes>
  );
}

export default App;
