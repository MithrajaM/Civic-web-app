import React from "react";

function SummaryCards() {
  const stats = { total: 120, pending: 45, resolved: 75 };

  return (
    <div className="grid grid-cols-3 gap-4 my-4">
      <div className="p-4 bg-blue-100 rounded-xl shadow">
        <h3 className="text-lg font-semibold">Total Complaints</h3>
        <p className="text-2xl font-bold">{stats.total}</p>
      </div>
      <div className="p-4 bg-yellow-100 rounded-xl shadow">
        <h3 className="text-lg font-semibold">Pending</h3>
        <p className="text-2xl font-bold">{stats.pending}</p>
      </div>
      <div className="p-4 bg-green-100 rounded-xl shadow">
        <h3 className="text-lg font-semibold">Resolved</h3>
        <p className="text-2xl font-bold">{stats.resolved}</p>
      </div>
    </div>
  );
}

export default SummaryCards;
