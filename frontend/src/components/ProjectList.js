import React, { useEffect, useState } from "react";
import api, { DEPARTMENT_COLORS } from "../api";
import ProjectForm from "./ProjectForm";

export default function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const load = () => {
    api.listProjects().then(setProjects).catch(() =>
      setError("Could not reach the CitySync API. Is the backend running on port 8000?")
    );
  };

  useEffect(load, []);

  const handleCreate = async (data) => {
    await api.createProject(data);
    setShowForm(false);
    load();
  };

  const handleUpdate = async (data) => {
    await api.updateProject(editing.id, data);
    setEditing(null);
    load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this project from CitySync AI?")) return;
    await api.deleteProject(id);
    load();
  };

  return (
    <div>
      <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div className="eyebrow">Project Registry</div>
          <h1 className="page-title">All Infrastructure Projects</h1>
          <p className="page-subtitle">Every department enters its projects here so the coordination engine can cross-check them.</p>
        </div>
        {!showForm && !editing && (
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>+ Add Project</button>
        )}
      </div>

      {error && <div className="error-text">{error}</div>}

      {showForm && (
        <ProjectForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
      )}
      {editing && (
        <ProjectForm initial={editing} onSubmit={handleUpdate} onCancel={() => setEditing(null)} />
      )}

      <div className="card" style={{ padding: 0, overflowX: "auto" }}>
        <table className="table">
          <thead>
            <tr>
              <th>Project</th>
              <th>Department</th>
              <th>Location</th>
              <th>Timeline</th>
              <th>Priority</th>
              <th>Progress</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id}>
                <td>
                  <div style={{ fontWeight: 600 }}>{p.name}</div>
                  <div style={{ fontSize: 11.5, color: "var(--steel)" }}>{p.project_type}</div>
                </td>
                <td>
                  <span className="dept-chip">
                    <span className="dept-dot" style={{ "--dept-color": DEPARTMENT_COLORS[p.department] }} />
                    {p.department}
                  </span>
                </td>
                <td style={{ fontSize: 12.5, color: "var(--steel)" }}>{p.address}</td>
                <td style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>
                  {p.start_date} <br /> → {p.end_date}
                </td>
                <td>{p.priority}</td>
                <td>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${p.progress}%` }} />
                  </div>
                  <div style={{ fontSize: 11, color: "var(--steel)", marginTop: 3 }}>{p.progress}%</div>
                </td>
                <td>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button className="icon-btn" onClick={() => { setEditing(p); setShowForm(false); }}>Edit</button>
                    <button className="btn btn-danger btn-small" onClick={() => handleDelete(p.id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {projects.length === 0 && !error && (
              <tr><td colSpan={7} style={{ textAlign: "center", color: "var(--steel)", padding: 30 }}>No projects yet. Add the first one above.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
