import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { day: "Mon", complaints: 10 },
  { day: "Tue", complaints: 15 },
  { day: "Wed", complaints: 8 },
  { day: "Thu", complaints: 20 },
  { day: "Fri", complaints: 18 },
  { day: "Sat", complaints: 12 },
  { day: "Sun", complaints: 9 }
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const { day, complaints } = payload[0].payload;
    return (
      <div
        style={{
          background: "white",
          border: "1px solid #ccc",
          padding: "5px",
          borderRadius: "4px"
        }}
      >
        <p>{day}</p>
        <p>{complaints} complaints</p>
      </div>
    );
  }
  return null;
};

function ComplaintsChart() {
  return (
    <div style={{ width: "100%", height: "400px" }}>
      <h3>Complaints This Week</h3>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="complaints"
            stroke="#8884d8"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
export default ComplaintsChart;
