// pages/AllComplaintsPage.jsx
import ComplaintsTable from "../components/ComplaintsTable";

export default function AllComplaintsPage({ complaints }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Complaints</h1>
      <ComplaintsTable complaints={complaints} />
    </div>
  );
}
