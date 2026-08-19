import React, { useEffect, useState } from "react";
import api, { DEPARTMENT_COLORS } from "../api";
import ConflictAlerts from "./ConflictAlerts";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [conflicts, setConflicts] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([api.getDashboardStats(), api.getConflicts()])
      .then(([s, c]) => {
        setStats(s);
        setConflicts(c);
      })
      .catch(() => setError("Could not reach the CitySync API. Is the backend running on port 8000?"));
  }, []);

  if (error) return <div className="error-text">{error}</div>;
  if (!stats || !conflicts) return <div className="loading-text">Loading city overview…</div>;

  const cards = [
    { label: "Total Projects", value: stats.total_projects, color: "var(--blueprint)" },
    { label: "Active Projects", value: stats.active_projects, color: "var(--blueprint-3)" },
    { label: "Completed", value: stats.completed_projects, color: "var(--green)" },
    { label: "High-Risk Projects", value: stats.high_risk_projects, color: "var(--red)" },
    { label: "Detected Conflicts", value: stats.total_conflicts, color: "var(--amber)" },
  ];

  return (
    <div>
      <div className="page-header">
        <div className="eyebrow">City Overview — Nagpur</div>
        <h1 className="page-title">Coordination Dashboard</h1>
        <p className="page-subtitle">
          Live status across all registered department projects and the conflicts the intelligence engine has found between them.
        </p>
      </div>

      <div className="stat-grid">
        {cards.map((c) => (
          <div key={c.label} className="stat-card" style={{ "--accent-color": c.color }}>
            <div className="stat-label">{c.label}</div>
            <div className="stat-value">{c.value}</div>
          </div>
        ))}
      </div>

      <div className="two-col">
        <div>
          <h2 className="section-title">Conflict &amp; Risk Alerts</h2>
          <ConflictAlerts conflicts={conflicts} />
        </div>

        <div className="card">
          <h2 className="section-title">Projects by Department</h2>
          {Object.entries(stats.by_department).map(([dept, count]) => (
            <div key={dept} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                <span className="dept-chip">
                  <span className="dept-dot" style={{ "--dept-color": DEPARTMENT_COLORS[dept] }} />
                  {dept}
                </span>
                <span style={{ fontFamily: "var(--font-mono)", color: "var(--steel)" }}>{count}</span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${(count / stats.total_projects) * 100}%`,
                    background: DEPARTMENT_COLORS[dept],
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
