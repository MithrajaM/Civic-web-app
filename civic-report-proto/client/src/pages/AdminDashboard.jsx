import React from "react";
import SummaryCards from "../components/SummaryCards";
import FilterSection from "../components/FilterSection";
import ComplaintsChart from "../components/ComplaintsChart";
import ComplaintsMap from "../components/ComplaintsMap";
import RecentActivity from "../components/RecentActivity";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  // sample numbers (replace with props/data later)
  const stats = {
    total: 120,
    pending: 45,
    resolved: 75,
  };

  // handlers
  const handleCardClick = (type) => {
    if (type === "total") navigate("/complaints");
    if (type === "pending") navigate("/complaints/pending");
    if (type === "resolved") navigate("/complaints/resolved");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Admin Dashboard</h1>

      {/* Section 1: Stats */}
      <section style={{ marginBottom: "20px" }}>
        <SummaryCards stats={stats} onCardClick={handleCardClick} />
      </section>

      {/* Section 2: Filters */}
      <section style={{ marginBottom: "20px" }}>
        <FilterSection />
      </section>

      {/* Section 3: Weekly Graph */}
      <section style={{ marginBottom: "20px" }}>
        <ComplaintsChart />
      </section>

      {/* Section 4: Map */}
      <section style={{ marginBottom: "20px" }}>
        <ComplaintsMap />
      </section>

      {/* Section 5: Recent Activity */}
      <section>
        <RecentActivity />
      </section>
    </div>
  );
}
export default AdminDashboard;
