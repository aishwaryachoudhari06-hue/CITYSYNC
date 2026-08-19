import React, { useEffect, useState } from "react";
import api, { DEPARTMENT_COLORS } from "../api";
import ProjectForm from "./ProjectForm";
import { t, formatINR } from "../i18n";

export default function DepartmentDashboard({ lang = "en", department = "Water" }) {
  const [projects, setProjects] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [respondingComplaint, setRespondingComplaint] = useState(null);
  const [responseText, setResponseText] = useState("");
  const [newStatus, setNewStatus] = useState("In Progress");
  const [error, setError] = useState(null);

  const loadData = () => {
    Promise.all([
      api.listProjects(department),
      api.listComplaints(department),
    ])
      .then(([p, c]) => {
        setProjects(p);
        setComplaints(c);
      })
      .catch(() => setError("Failed to fetch department records. Ensure backend is running."));
  };

  useEffect(loadData, [department]);

  const handleCreate = async (data) => {
    await api.createProject({ ...data, department });
    setShowForm(false);
    loadData();
  };

  const handleUpdate = async (data) => {
    await api.updateProject(editingProject.id, data);
    setEditingProject(null);
    loadData();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this department project?")) return;
    await api.deleteProject(id);
    loadData();
  };

  const handleResolveComplaint = async (e) => {
    e.preventDefault();
    if (!respondingComplaint) return;
    await api.updateComplaint(respondingComplaint.id, {
      status: newStatus,
      response_note: responseText,
    });
    setRespondingComplaint(null);
    setResponseText("");
    loadData();
  };

  const totalAllocated = projects.reduce((acc, p) => acc + (p.budget_allocated || 0), 0);
  const totalSpent = projects.reduce((acc, p) => acc + (p.budget_spent || 0), 0);
  const remaining = Math.max(0, totalAllocated - totalSpent);
  const deptColor = DEPARTMENT_COLORS[department] || "var(--blueprint)";

  return (
    <div>
      {/* Department Header */}
      <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderBottom: `3px solid ${deptColor}`, paddingBottom: 14 }}>
        <div>
          <div className="eyebrow" style={{ color: deptColor, fontWeight: 700 }}>
            DEPARTMENT WORKSPACE — NAGPUR MUNICIPAL CORPORATION
          </div>
          <h1 className="page-title" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="dept-dot" style={{ "--dept-color": deptColor, width: 14, height: 14 }} />
            {department} Department Portal
          </h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>
            {t("dept_view_only_notice", lang).replace("{dept}", department)}
          </p>
        </div>
        {!showForm && !editingProject && (
          <button className="btn btn-primary" onClick={() => setShowForm(true)} style={{ background: deptColor }}>
            {t("dept_action_new", lang)}
          </button>
        )}
      </div>

      {error && <div className="error-text" style={{ marginBottom: 16 }}>{error}</div>}

      {/* Department KPIs */}
      <div className="stat-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", margin: "20px 0" }}>
        <div className="stat-card" style={{ "--accent-color": deptColor }}>
          <div className="stat-label">Active {department} Projects</div>
          <div className="stat-value">{projects.length}</div>
        </div>
        <div className="stat-card" style={{ "--accent-color": "var(--green)" }}>
          <div className="stat-label">{department} Budget Sanctioned</div>
          <div className="stat-value">{formatINR(totalAllocated)}</div>
        </div>
        <div className="stat-card" style={{ "--accent-color": "#8B5FBF" }}>
          <div className="stat-label">{department} Budget Spent</div>
          <div className="stat-value">{formatINR(totalSpent)}</div>
        </div>
        <div className="stat-card" style={{ "--accent-color": "var(--amber)" }}>
          <div className="stat-label">{department} Grievances</div>
          <div className="stat-value">{complaints.length}</div>
        </div>
      </div>

      {/* Forms Modal/Inline */}
      {showForm && (
        <ProjectForm
          initial={{ department }}
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
        />
      )}
      {editingProject && (
        <ProjectForm
          initial={editingProject}
          onSubmit={handleUpdate}
          onCancel={() => setEditingProject(null)}
        />
      )}

      {/* Department Projects Registry Table */}
      <div className="card" style={{ padding: 0, overflowX: "auto", marginBottom: 24 }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 className="section-title" style={{ fontSize: 16, margin: 0 }}>
            📋 Ongoing &amp; Planned {department} Works
          </h2>
          <span style={{ fontSize: 12, color: "var(--steel)" }}>
            Remaining Funds: <strong>{formatINR(remaining)}</strong>
          </span>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Work / Project</th>
              <th>Location Address</th>
              <th>Dates Timeline</th>
              <th>Budget (Sanctioned / Spent)</th>
              <th>Priority</th>
              <th>Progress</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id}>
                <td>
                  <div style={{ fontWeight: 700, color: "#ffffff" }}>{p.name}</div>
                  <div style={{ fontSize: 11.5, color: "var(--steel)" }}>{p.project_type} • {p.funding_source || "NMC Fund"}</div>
                </td>
                <td style={{ fontSize: 12.5, color: "var(--steel-light)" }}>{p.address}</td>
                <td style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>
                  {p.start_date} <br /> → {p.end_date}
                </td>
                <td style={{ fontSize: 12, fontFamily: "var(--font-mono)" }}>
                  <div>{formatINR(p.budget_allocated)}</div>
                  <div style={{ fontSize: 11, color: "var(--steel)" }}>Spent: {formatINR(p.budget_spent)}</div>
                </td>
                <td>
                  <span className="badge" style={{
                    background: p.priority === "Critical" ? "rgba(224, 76, 76, 0.2)" : "rgba(46, 125, 175, 0.2)",
                    color: p.priority === "Critical" ? "var(--red)" : "var(--blueprint-light)"
                  }}>
                    {p.priority}
                  </span>
                </td>
                <td>
                  <div className="progress-track" style={{ width: 100 }}>
                    <div className="progress-fill" style={{ width: `${p.progress}%`, background: deptColor }} />
                  </div>
                  <div style={{ fontSize: 11, color: "var(--steel)", marginTop: 3 }}>{p.progress}%</div>
                </td>
                <td>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button className="icon-btn" onClick={() => { setEditingProject(p); setShowForm(false); }}>Edit</button>
                    <button className="btn btn-danger btn-small" onClick={() => handleDelete(p.id)}>Del</button>
                  </div>
                </td>
              </tr>
            ))}
            {projects.length === 0 && (
              <tr>
                <td colSpan={7} style={{ textAlign: "center", padding: 30, color: "var(--steel)" }}>
                  No works registered under {department} Department yet. Click "+ Add Department Project" to create one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Department Grievance Resolution Desk */}
      <div className="card">
        <h2 className="section-title">📢 Public Grievances Assigned to {department} Department</h2>
        <p className="page-subtitle" style={{ fontSize: 13, marginBottom: 16 }}>
          Review citizen complaints submitted for {department} issues and post status updates or response notes.
        </p>

        {respondingComplaint && (
          <div style={{ background: "var(--bg-glass)", border: "1px solid var(--blueprint)", borderRadius: 12, padding: 18, marginBottom: 20 }}>
            <h3 style={{ fontSize: 16, marginTop: 0 }}>Respond to Complaint #{respondingComplaint.id}: {respondingComplaint.title}</h3>
            <p style={{ fontSize: 13, color: "var(--steel)" }}>{respondingComplaint.description} — Submitted by {respondingComplaint.citizen_name}</p>
            <form onSubmit={handleResolveComplaint}>
              <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                <div style={{ flex: 1 }}>
                  <label className="form-label">Update Status</label>
                  <select className="form-input" value={newStatus} onChange={(e) => setNewStatus(e.target.value)}>
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>
              <div style={{ marginBottom: 12 }}>
                <label className="form-label">Official Department Note / Response</label>
                <textarea
                  className="form-input"
                  rows={3}
                  value={responseText}
                  onChange={(e) => setResponseText(e.target.value)}
                  placeholder="e.g. Field repair crew dispatched to location. Work expected to complete by evening."
                  required
                />
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button type="submit" className="btn btn-primary btn-small">Save Official Response</button>
                <button type="button" className="btn btn-secondary btn-small" onClick={() => setRespondingComplaint(null)}>Cancel</button>
              </div>
            </form>
          </div>
        )}

        <div style={{ display: "grid", gap: 12 }}>
          {complaints.map((c) => (
            <div key={c.id} style={{ background: "var(--bg-glass)", border: "1px solid var(--border)", borderRadius: 10, padding: 14, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#ffffff" }}>{c.title}</div>
                <div style={{ fontSize: 13, color: "var(--steel-light)", margin: "4px 0" }}>{c.description}</div>
                <div style={{ fontSize: 12, color: "var(--steel)" }}>
                  📍 {c.address} | Category: <strong>{c.category}</strong> | Citizen: <strong>{c.citizen_name || "Anonymous"}</strong> ({c.citizen_phone || "N/A"})
                </div>
                {c.response_note && (
                  <div style={{ background: "rgba(46, 125, 175, 0.15)", borderLeft: "3px solid var(--blueprint)", padding: "6px 10px", marginTop: 8, fontSize: 12, borderRadius: 4 }}>
                    <strong>Dept Response:</strong> {c.response_note}
                  </div>
                )}
              </div>
              <div style={{ textAlign: "right" }}>
                <span className="badge" style={{
                  background: c.status === "Resolved" ? "rgba(60, 157, 107, 0.2)" : c.status === "In Progress" ? "rgba(232, 163, 61, 0.2)" : "rgba(201, 162, 39, 0.2)",
                  color: c.status === "Resolved" ? "#3C9D6B" : c.status === "In Progress" ? "#E8A33D" : "#C9A227",
                  marginBottom: 8, display: "inline-block"
                }}>
                  {c.status}
                </span>
                <div>
                  <button
                    className="btn btn-secondary btn-small"
                    onClick={() => { setRespondingComplaint(c); setNewStatus(c.status); setResponseText(c.response_note || ""); }}
                  >
                    Update / Respond
                  </button>
                </div>
              </div>
            </div>
          ))}
          {complaints.length === 0 && (
            <div style={{ textAlign: "center", padding: 24, color: "var(--steel)" }}>
              No complaints currently assigned to {department} Department.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
