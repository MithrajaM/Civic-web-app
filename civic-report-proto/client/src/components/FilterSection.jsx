import React, { useState } from "react";

function FilterSection() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [location, setLocation] = useState("");

  return (
    <div className="p-4 bg-gray-100 rounded-xl shadow flex gap-4 items-center">
      <div>
        <label className="block">Start Date</label>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="border p-1 rounded"
        />
      </div>
      <div>
        <label className="block">End Date</label>
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="border p-1 rounded"
        />
      </div>
      <div>
        <label className="block">Location</label>
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="border p-1 rounded"
        >
          <option value="">All</option>
          <option value="Chennai">Chennai</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Delhi">Delhi</option>
        </select>
      </div>
    </div>
  );
}

export default FilterSection;
