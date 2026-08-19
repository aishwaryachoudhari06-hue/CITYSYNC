import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, Tooltip } from "react-leaflet";
import api, { DEPARTMENT_COLORS } from "../api";

// Nagpur city center
const NAGPUR_CENTER = [21.1458, 79.0882];

export default function MapView() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .listProjects()
      .then(setProjects)
      .catch(() => setError("Could not reach the CitySync API. Is the backend running on port 8000?"));
  }, []);

  return (
    <div>
      <div className="page-header">
        <div className="eyebrow">Interactive City Map</div>
        <h1 className="page-title">Nagpur Infrastructure Projects</h1>
        <p className="page-subtitle">
          Every registered project plotted by location. Click a marker for full details. Colors indicate the owning department.
        </p>
      </div>

      {error && <div className="error-text">{error}</div>}

      <div className="map-wrap">
        <MapContainer center={NAGPUR_CENTER} zoom={12} style={{ height: "100%", width: "100%" }}>
          {/*
            Default basemap: OpenStreetMap via Leaflet — free, no API key needed.
            To use Google Maps tiles instead, see the README section
            "Switching the map to Google Maps".
          */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {projects.map((p) => (
            <CircleMarker
              key={p.id}
              center={[p.latitude, p.longitude]}
              radius={10}
              pathOptions={{
                color: "#ffffff",
                weight: 2,
                fillColor: DEPARTMENT_COLORS[p.department] || "#6b7a8f",
                fillOpacity: 0.9,
              }}
            >
              <Tooltip direction="top" offset={[0, -8]}>{p.name}</Tooltip>
              <Popup>
                <div className="popup-title">{p.name}</div>
                <div className="popup-row"><strong>{p.department}</strong> · {p.project_type}</div>
                <div className="popup-row">{p.address}</div>
                <div className="popup-row">{p.start_date} → {p.end_date}</div>
                <div className="popup-row">Priority: {p.priority} · {p.progress}% complete</div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>

        <div className="map-legend">
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, letterSpacing: 0.5, color: "var(--steel)" }}>
            DEPARTMENTS
          </div>
          {Object.entries(DEPARTMENT_COLORS).map(([dept, color]) => (
            <div key={dept} className="legend-row">
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: color, display: "inline-block" }} />
              {dept}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
