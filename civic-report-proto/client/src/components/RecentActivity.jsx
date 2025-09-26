import React from "react";

const recentComplaints = [
  { id: 101, category: "Road", status: "Pending", date: "2025-09-21" },
  { id: 102, category: "Water", status: "Resolved", date: "2025-09-20" },
  { id: 103, category: "Electricity", status: "Pending", date: "2025-09-20" },
  { id: 104, category: "Sanitation", status: "Resolved", date: "2025-09-19" },
  { id: 105, category: "Waste", status: "Pending", date: "2025-09-19" }
];

function RecentActivity() {
  return (
    <div className="p-4 bg-white rounded-xl shadow">
      <h3 className="text-lg font-semibold mb-4">Recent Complaints</h3>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Category</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Date</th>
          </tr>
        </thead>
        <tbody>
          {recentComplaints.map((c) => (
            <tr key={c.id}>
              <td className="p-2 border">{c.id}</td>
              <td className="p-2 border">{c.category}</td>
              <td className="p-2 border">{c.status}</td>
              <td className="p-2 border">{c.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentActivity;
