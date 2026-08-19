import React, { useEffect, useState } from "react";
import api, { DEPARTMENTS, DEPARTMENT_COLORS } from "../api";
import { t } from "../i18n";

export default function PublicPortal({ lang = "en", currentUser, onOpenHelpline }) {
  const [complaints, setComplaints] = useState([]);
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [department, setDepartment] = useState("Water");
  const [category, setCategory] = useState("Water Leakage");
  const [address, setAddress] = useState("");
  const [citizenName, setCitizenName] = useState(currentUser?.full_name || "");
  const [citizenPhone, setCitizenPhone] = useState(currentUser?.phone || "");
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);

  const CATEGORIES = {
    Water: ["Water Leakage", "No Water Supply", "Contaminated Water", "Pipeline Repair"],
    Electricity: ["Streetlight Outage", "Power Cut / Fault", "Overhead Cable Hazard", "Transformer Issue"],
    Road: ["Potholes & Road Repairs", "Damaged Footpath", "Waterlogging on Road", "Encroachment"],
    Gas: ["Gas Leakage Emergency", "PNG Connection Delay", "Pipeline Excavation Safety"],
    Drainage: ["Drainage Overflow", "Choked Storm Drain", "Sewage Backflow", "Open Manhole"],
    Telecom: ["Fiber Trench Left Open", "Loose Hanging Cable", "Duct Excavation"],
  };

  const loadData = () => {
    Promise.all([api.listComplaints(), api.listProjects()])
      .then(([c, p]) => {
        setComplaints(c);
        setProjects(p);
      })
      .catch(() => {});
  };

  useEffect(loadData, []);

  useEffect(() => {
    if (currentUser) {
      if (currentUser.full_name) setCitizenName(currentUser.full_name);
      if (currentUser.phone) setCitizenPhone(currentUser.phone);
    }
  }, [currentUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccessMsg(null);

    try {
      await api.createComplaint({
        title,
        description,
        department,
        category,
        address,
        citizen_name: citizenName || currentUser?.username || "Nagpur Resident",
        citizen_phone: citizenPhone || "N/A",
      });

      setSuccessMsg("Complaint successfully registered with Nagpur Municipal Corporation!");
      setTitle("");
      setDescription("");
      setAddress("");
      setShowForm(false);
      loadData();
    } catch (err) {
      alert("Failed to submit complaint. Please check fields.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Banner */}
      <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div className="eyebrow" style={{ color: "var(--blueprint-light)", fontWeight: 700 }}>
            CITIZEN PORTAL — NAGPUR MUNICIPAL CORPORATION
          </div>
          <h1 className="page-title">{t("public_title", lang)}</h1>
          <p className="page-subtitle">{t("public_subtitle", lang)}</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? "✕ Close Form" : `📝 ${t("raise_complaint", lang)}`}
          </button>
          <button className="btn btn-secondary" onClick={onOpenHelpline} style={{ border: "1px solid var(--amber)", color: "var(--amber)" }}>
            📞 {t("nav_helplines", lang)}
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="card" style={{ borderLeft: "4px solid var(--green)", background: "rgba(60, 157, 107, 0.15)", marginBottom: 20 }}>
          <strong>✅ {successMsg}</strong>
        </div>
      )}

      {/* Complaint Registration Form */}
      {showForm && (
        <div className="card" style={{ marginBottom: 24, border: "1px solid var(--blueprint)" }}>
          <h2 className="section-title" style={{ marginTop: 0 }}>✍️ {t("raise_complaint", lang)}</h2>
          <form onSubmit={handleSubmit}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14, marginBottom: 14 }}>
              <div className="form-group">
                <label className="form-label">{t("complaint_dept", lang)}</label>
                <select
                  className="form-input"
                  value={department}
                  onChange={(e) => {
                    setDepartment(e.target.value);
                    setCategory(CATEGORIES[e.target.value][0]);
                  }}
                >
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>{d} Department</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">{t("complaint_cat", lang)}</label>
                <select
                  className="form-input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {(CATEGORIES[department] || []).map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 14 }}>
              <label className="form-label">{t("complaint_title", lang)}</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Water leaking from broken main pipe near Wardha Road square"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: 14 }}>
              <label className="form-label">{t("complaint_address", lang)}</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Dharampeth Wardha Road, Near Shankar Nagar Square, Nagpur"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: 14 }}>
              <label className="form-label">{t("complaint_desc", lang)}</label>
              <textarea
                className="form-input"
                rows={3}
                placeholder="Provide details about the issue..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14, marginBottom: 20 }}>
              <div className="form-group">
                <label className="form-label">{t("citizen_name", lang)}</label>
                <input
                  type="text"
                  className="form-input"
                  value={citizenName}
                  onChange={(e) => setCitizenName(e.target.value)}
                  placeholder="Your Full Name"
                />
              </div>

              <div className="form-group">
                <label className="form-label">{t("citizen_phone", lang)}</label>
                <input
                  type="text"
                  className="form-input"
                  value={citizenPhone}
                  onChange={(e) => setCitizenPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                />
              </div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? "Submitting..." : t("submit_complaint", lang)}
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Grid: Public Grievance Status & Ongoing City Alerts */}
      <div className="two-col" style={{ gap: 20 }}>
        {/* Track Complaints */}
        <div>
          <h2 className="section-title">📌 {t("track_complaints", lang)}</h2>
          <div style={{ display: "grid", gap: 12 }}>
            {complaints.map((c) => {
              const deptColor = DEPARTMENT_COLORS[c.department] || "var(--blueprint)";
              return (
                <div key={c.id} className="card" style={{ borderLeft: `4px solid ${deptColor}`, padding: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <span className="dept-chip">
                      <span className="dept-dot" style={{ "--dept-color": deptColor }} />
                      {c.department} Department
                    </span>
                    <span className="badge" style={{
                      background: c.status === "Resolved" ? "rgba(60, 157, 107, 0.2)" : c.status === "In Progress" ? "rgba(232, 163, 61, 0.2)" : "rgba(201, 162, 39, 0.2)",
                      color: c.status === "Resolved" ? "#3C9D6B" : c.status === "In Progress" ? "#E8A33D" : "#C9A227",
                    }}>
                      {c.status}
                    </span>
                  </div>

                  <h3 style={{ fontSize: 16, margin: "6px 0", color: "#ffffff" }}>{c.title}</h3>
                  <div style={{ fontSize: 13, color: "var(--steel-light)", marginBottom: 6 }}>{c.description}</div>
                  <div style={{ fontSize: 12, color: "var(--steel)" }}>
                    📍 {c.address} | Category: <strong>{c.category}</strong>
                  </div>

                  {c.response_note && (
                    <div style={{ background: "rgba(46, 125, 175, 0.15)", borderLeft: "3px solid var(--blueprint)", padding: "8px 12px", marginTop: 10, borderRadius: 6, fontSize: 12 }}>
                      <strong style={{ color: "var(--blueprint-light)" }}>NMC Department Response:</strong> {c.response_note}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Nagpur Public Works & Road Advisories */}
        <div>
          <h2 className="section-title">🚧 Active Civic Works & Road Advisories</h2>
          <div style={{ display: "grid", gap: 12 }}>
            {projects.map((p) => (
              <div key={p.id} className="card" style={{ padding: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="dept-chip" style={{ fontSize: 11 }}>
                    <span className="dept-dot" style={{ "--dept-color": DEPARTMENT_COLORS[p.department] }} />
                    {p.department}
                  </span>
                  <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--steel)" }}>
                    {p.start_date} to {p.end_date}
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: 14, margin: "6px 0", color: "#ffffff" }}>{p.name}</div>
                <div style={{ fontSize: 12, color: "var(--steel-light)" }}>📍 {p.address}</div>
                <div style={{ fontSize: 12, color: "var(--steel)", marginTop: 4 }}>{p.notes}</div>
                <div className="progress-track" style={{ marginTop: 8 }}>
                  <div className="progress-fill" style={{ width: `${p.progress}%`, background: DEPARTMENT_COLORS[p.department] }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
