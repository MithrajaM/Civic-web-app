import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const complaints = [
  { id: 1, category: "Water", status: "Pending", lat: 13.0827, lng: 80.2707 },
  { id: 2, category: "Electricity", status: "Resolved", lat: 12.9716, lng: 77.5946 },
  { id: 3, category: "Waste", status: "Pending", lat: 28.7041, lng: 77.1025 }
];

function ComplaintsMap() {
  return (
    <div className="p-4 bg-white rounded-xl shadow h-96">
      <h3 className="text-lg font-semibold mb-4">Complaints Map</h3>
      <MapContainer center={[20.5937, 78.9629]} zoom={5} style={{ height: "100%", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {complaints.map((c) => (
          <Marker key={c.id} position={[c.lat, c.lng]}>
            <Popup>
              <b>{c.category}</b> - {c.status}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default ComplaintsMap;
