import React, { useEffect, useState } from "react";
import api, { DEPARTMENT_COLORS } from "../api";
import ConflictAlerts from "./ConflictAlerts";
import { t, formatINR } from "../i18n";

export default function NmcDashboard({ lang = "en" }) {
  const [stats, setStats] = useState(null);
  const [conflicts, setConflicts] = useState([]);
  const [budget, setBudget] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([
      api.getDashboardStats(),
      api.getConflicts(),
      api.getBudgetSummary(),
      api.listComplaints(),
    ])
      .then(([s, c, b, comp]) => {
        setStats(s);
        setConflicts(c);
        setBudget(b);
        setComplaints(comp);
      })
      .catch(() => setError("Could not reach CitySync API backend. Make sure FastAPI server is running."));
  }, []);

  if (error) return <div className="error-text">{error}</div>;
  if (!stats || !budget) return <div className="loading-text">Loading NMC Central Overview...</div>;

  const statCards = [
    { label: t("stat_total_projects", lang), value: stats.total_projects, color: "var(--blueprint)" },
    { label: t("stat_active_projects", lang), value: stats.active_projects, color: "var(--blueprint-3)" },
    { label: t("stat_high_risk", lang), value: stats.high_risk_projects, color: "var(--red)" },
    { label: t("stat_detected_conflicts", lang), value: stats.total_conflicts, color: "var(--amber)" },
    { label: t("stat_city_budget", lang), value: formatINR(budget.total_city_allocated), color: "var(--green)" },
    { label: t("stat_budget_spent", lang), value: formatINR(budget.total_city_spent), color: "#8B5FBF" },
    { label: t("stat_public_complaints", lang), value: complaints.length, color: "#E8A33D" },
  ];

  return (
    <div>
      <div className="page-header" style={{ marginBottom: 24 }}>
        <div className="eyebrow" style={{ color: "var(--amber)", fontWeight: 700 }}>NAGPUR MUNICIPAL CORPORATION — MAIN CENTRAL DASHBOARD</div>
        <h1 className="page-title">{t("nmc_title", lang)}</h1>
        <p className="page-subtitle">{t("nmc_subtitle", lang)}</p>
      </div>

      {/* Primary KPI Grid */}
      <div className="stat-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", marginBottom: 24 }}>
        {statCards.map((c) => (
          <div key={c.label} className="stat-card" style={{ "--accent-color": c.color, padding: "16px 18px" }}>
            <div className="stat-label">{c.label}</div>
            <div className="stat-value" style={{ fontSize: 24, marginTop: 4 }}>{c.value}</div>
          </div>
        ))}
      </div>

      {/* Budget & Expenditure Breakdown Section */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <h2 className="section-title" style={{ fontSize: 18, marginBottom: 2 }}>💰 {t("budget_title", lang)}</h2>
            <span style={{ fontSize: 12, color: "var(--steel)" }}>
              City Budget Sanctioned: {formatINR(budget.total_city_allocated)} | Spent: {formatINR(budget.total_city_spent)} | Remaining: {formatINR(budget.total_city_remaining)}
            </span>
          </div>
          <span className="badge" style={{ background: "var(--blueprint-soft)", color: "var(--blueprint-light)", padding: "6px 12px", borderRadius: 20, fontWeight: 700 }}>
            Utilization: {budget.utilization_percentage}%
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          {Object.entries(budget.by_department).map(([dept, data]) => {
            const pct = data.total_allocated > 0 ? (data.total_spent / data.total_allocated) * 100 : 0;
            return (
              <div key={dept} style={{ background: "var(--bg-glass)", border: "1px solid var(--border)", borderRadius: 10, padding: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span className="dept-chip">
                    <span className="dept-dot" style={{ "--dept-color": DEPARTMENT_COLORS[dept] || "var(--blueprint)" }} />
                    {dept} Department
                  </span>
                  <span style={{ fontSize: 12, color: "var(--steel-light)", fontWeight: 600 }}>{data.project_count} Projects</span>
                </div>

                <div style={{ fontSize: 13, display: "flex", justifyContent: "space-between", margin: "8px 0 4px" }}>
                  <span style={{ color: "var(--steel)" }}>Spent / Sanctioned:</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600 }}>
                    {formatINR(data.total_spent)} / {formatINR(data.total_allocated)}
                  </span>
                </div>

                <div className="progress-track" style={{ height: 8 }}>
                  <div
                    className="progress-fill"
                    style={{
                      width: `${Math.min(pct, 100)}%`,
                      background: DEPARTMENT_COLORS[dept] || "var(--blueprint)",
                    }}
                  />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--steel)", marginTop: 4 }}>
                  <span>Remaining: {formatINR(data.remaining)}</span>
                  <span>{pct.toFixed(1)}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Conflicts Intelligence & Department Projects */}
      <div className="two-col" style={{ gap: 20 }}>
        <div>
          <h2 className="section-title">🚨 Inter-Department Conflict Risk Intelligence</h2>
          <ConflictAlerts conflicts={conflicts} />
        </div>

        <div>
          <div className="card" style={{ marginBottom: 20 }}>
            <h2 className="section-title">🏢 Projects & Work Distribution</h2>
            {Object.entries(stats.by_department).map(([dept, count]) => (
              <div key={dept} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                  <span className="dept-chip">
                    <span className="dept-dot" style={{ "--dept-color": DEPARTMENT_COLORS[dept] }} />
                    {dept} Department
                  </span>
                  <span style={{ fontFamily: "var(--font-mono)", color: "var(--steel-light)" }}>{count} Active Works</span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${(count / (stats.total_projects || 1)) * 100}%`,
                      background: DEPARTMENT_COLORS[dept],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <h2 className="section-title">🗣️ Recent Public Complaints</h2>
            {complaints.slice(0, 4).map((c) => (
              <div key={c.id} style={{ borderBottom: "1px dashed var(--border)", paddingBottom: 10, marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 600 }}>
                  <span>{c.title}</span>
                  <span style={{
                    fontSize: 10,
                    padding: "2px 8px",
                    borderRadius: 10,
                    background: c.status === "Resolved" ? "rgba(60, 157, 107, 0.2)" : c.status === "In Progress" ? "rgba(232, 163, 61, 0.2)" : "rgba(201, 162, 39, 0.2)",
                    color: c.status === "Resolved" ? "#3C9D6B" : c.status === "In Progress" ? "#E8A33D" : "#C9A227",
                  }}>
                    {c.status}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: "var(--steel)", marginTop: 2 }}>
                  Dept: <strong>{c.department}</strong> | Address: {c.address}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
