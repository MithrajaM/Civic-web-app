// pages/PendingComplaintsPage.jsx
import ComplaintsTable from "../components/ComplaintsTable";

export default function PendingComplaintsPage({ complaints }) {
  const pending = complaints.filter((c) => c.status === "Pending");

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Pending Complaints</h1>
      <ComplaintsTable complaints={pending} />
    </div>
  );
}
