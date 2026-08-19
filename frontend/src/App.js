import React from "react";
import { HashRouter, Routes, Route, NavLink } from "react-router-dom";
import "./App.css";
import Dashboard from "./components/Dashboard";
import MapView from "./components/MapView";
import ProjectList from "./components/ProjectList";
import WhatIfSimulator from "./components/WhatIfSimulator";
const API_BASE_URL = "https://citysync-56rj.onrender.com";
// inside components/Dashboard.js, MapView.js, etc.
import { API_BASE_URL } from "../config";

useEffect(() => {
  fetch(`${API_BASE_URL}/analytics`)
    .then((res) => res.json())
    .then((data) => setData(data));
}, []);
const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: "grid", end: true },
  { to: "/map", label: "City Map", icon: "map" },
  { to: "/projects", label: "Projects", icon: "list" },
  { to: "/whatif", label: "What-If Simulator", icon: "sim" },
];

function Icon({ name }) {
  const paths = {
    grid: "M3 3h7v7H3V3zm11 0h7v7h-7V3zM3 14h7v7H3v-7zm11 0h7v7h-7v-7z",
    map: "M9 3 3 5v16l6-2 6 2 6-2V3l-6 2-6-2zm0 0v16m6-14v16",
    list: "M4 6h16M4 12h16M4 18h10",
    sim: "M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5M17.5 17.5 20 20M6 18l2.5-2.5M17.5 6.5 20 4",
  };
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

export default function App() {
  return (
    <HashRouter>
      <div className="shell">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-mark">CS</div>
            <div className="brand-text">
              <div className="brand-title">CitySync AI</div>
              <div className="brand-sub">Nagpur Municipal Corporation</div>
            </div>
          </div>

          <nav className="nav">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
              >
                <Icon name={item.icon} />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="sidebar-footer">
            <div className="footer-label">SYSTEM STATUS</div>
            <div className="footer-status">
              <span className="dot" /> Conflict engine live
            </div>
          </div>
        </aside>

        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/map" element={<MapView />} />
            <Route path="/projects" element={<ProjectList />} />
            <Route path="/whatif" element={<WhatIfSimulator />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}
