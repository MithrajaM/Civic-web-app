// components/ComplaintsTable.jsx
export default function ComplaintsTable({ complaints }) {
  return (
    <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
      <thead>
        <tr className="bg-gray-100 text-gray-700">
          <th className="px-6 py-3 text-left">Complaint ID</th>
          <th className="px-6 py-3 text-left">Date</th>
          <th className="px-6 py-3 text-left">Location</th>
          <th className="px-6 py-3 text-left">Status</th>
        </tr>
      </thead>
      <tbody>
        {complaints.map((c) => (
          <tr key={c.id} className="border-t">
            <td className="px-6 py-3">{c.id}</td>
            <td className="px-6 py-3">{c.date}</td>
            <td className="px-6 py-3">{c.location}</td>
            <td className="px-6 py-3">{c.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
