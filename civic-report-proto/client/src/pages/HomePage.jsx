import React from "react";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Welcome to Civic Report System</h1>
      <p>Use the navigation to access the Admin Dashboard.</p>

      <button
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          backgroundColor: "#007BFF",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
        onClick={() => navigate("/admin")}
      >
        Go to Admin Dashboard
      </button>
    </div>
  );
}
export default HomePage;
