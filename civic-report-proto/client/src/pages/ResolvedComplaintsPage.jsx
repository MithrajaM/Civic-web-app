// pages/ResolvedComplaintsPage.jsx
import ComplaintsTable from "../components/ComplaintsTable";

export default function ResolvedComplaintsPage({ complaints }) {
  const resolved = complaints.filter((c) => c.status === "Resolved");

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Resolved Complaints</h1>
      <ComplaintsTable complaints={resolved} />
    </div>
  );
}
