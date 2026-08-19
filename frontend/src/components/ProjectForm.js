import React, { useEffect, useState } from "react";
import { DEPARTMENTS, PRIORITIES } from "../api";

const BLANK = {
  name: "",
  department: "Water",
  project_type: "",
  address: "",
  latitude: "21.1458",
  longitude: "79.0882",
  start_date: "",
  end_date: "",
  progress: 0,
  priority: "Medium",
  dependencies: "",
  notes: "",
};

export default function ProjectForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(BLANK);

  useEffect(() => {
    if (initial) {
      setForm({ ...BLANK, ...initial });
    } else {
      setForm(BLANK);
    }
  }, [initial]);

  const set = (field) => (e) => {
    const value = e.target.type === "number" ? Number(e.target.value) : e.target.value;
    setForm((f) => ({ ...f, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      latitude: parseFloat(form.latitude),
      longitude: parseFloat(form.longitude),
      progress: Number(form.progress),
    });
  };

  return (
    <form className="card" style={{ marginBottom: 24 }} onSubmit={handleSubmit}>
      <h2 className="section-title">{initial ? "Edit Project" : "Register New Project"}</h2>
      <div className="form-grid">
        <div className="field span-2">
          <label>Project Name</label>
          <input required value={form.name} onChange={set("name")} placeholder="e.g. Wardha Road Water Pipeline Renewal" />
        </div>

        <div className="field">
          <label>Department</label>
          <select value={form.department} onChange={set("department")}>
            {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        <div className="field">
          <label>Project Type</label>
          <input required value={form.project_type} onChange={set("project_type")} placeholder="e.g. Pipeline Laying, Resurfacing" />
        </div>

        <div className="field span-2">
          <label>Address / Road</label>
          <input required value={form.address} onChange={set("address")} placeholder="e.g. Wardha Road, near Dharampeth, Nagpur" />
        </div>

        <div className="field">
          <label>Latitude</label>
          <input required type="number" step="0.0001" value={form.latitude} onChange={set("latitude")} />
        </div>

        <div className="field">
          <label>Longitude</label>
          <input required type="number" step="0.0001" value={form.longitude} onChange={set("longitude")} />
        </div>

        <div className="field">
          <label>Start Date</label>
          <input required type="date" value={form.start_date} onChange={set("start_date")} />
        </div>

        <div className="field">
          <label>Expected End Date</label>
          <input required type="date" value={form.end_date} onChange={set("end_date")} />
        </div>

        <div className="field">
          <label>Priority</label>
          <select value={form.priority} onChange={set("priority")}>
            {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        <div className="field">
          <label>Progress (%)</label>
          <input type="number" min="0" max="100" value={form.progress} onChange={set("progress")} />
        </div>

        <div className="field span-2">
          <label>Notes</label>
          <textarea rows={2} value={form.notes} onChange={set("notes")} placeholder="Optional details" />
        </div>
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
        <button type="submit" className="btn btn-primary">
          {initial ? "Save Changes" : "Add Project"}
        </button>
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
