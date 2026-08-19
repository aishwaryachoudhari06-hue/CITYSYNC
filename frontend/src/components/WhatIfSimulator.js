import React, { useEffect, useState } from "react";
import api from "../api";
import ConflictAlerts from "./ConflictAlerts";

export default function WhatIfSimulator() {
  const [projects, setProjects] = useState([]);
  const [projectId, setProjectId] = useState("");
  const [delayDays, setDelayDays] = useState(0);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.listProjects().then((data) => {
      setProjects(data);
      if (data.length > 0) setProjectId(String(data[0].id));
    }).catch(() => setError("Could not reach the CitySync API. Is the backend running on port 8000?"));
  }, []);

  const runSimulation = async (id, delay) => {
    if (!id) return;
    setLoading(true);
    try {
      const res = await api.runWhatIf(Number(id), Number(delay));
      setResult(res);
    } catch (e) {
      setError("Simulation failed. Check that the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (projectId) runSimulation(projectId, delayDays);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId]);

  const handleDelayChange = (value) => {
    setDelayDays(value);
    runSimulation(projectId, value);
  };

  return (
    <div>
      <div className="page-header">
        <div className="eyebrow">Decision Support</div>
        <h1 className="page-title">What-If Schedule Simulator</h1>
        <p className="page-subtitle">
          Test a schedule change before approving it. See which other projects would be affected if a project runs late or is moved earlier.
        </p>
      </div>

      {error && <div className="error-text">{error}</div>}

      <div className="sim-panel">
        <div className="card">
          <h2 className="section-title">Scenario</h2>

          <div className="field" style={{ marginBottom: 16 }}>
            <label>Project</label>
            <select value={projectId} onChange={(e) => setProjectId(e.target.value)}>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>Schedule Shift (days)</label>
            <div className="slider-row">
              <input
                type="range"
                min="-15"
                max="30"
                value={delayDays}
                onChange={(e) => handleDelayChange(e.target.value)}
              />
              <span className="delay-value">{delayDays > 0 ? `+${delayDays}` : delayDays} d</span>
            </div>
          </div>

          <p style={{ fontSize: 12, color: "var(--steel)", marginTop: 14 }}>
            Positive values delay the project; negative values pull it earlier. The engine
            recalculates the timeline and checks for new location/date overlaps with every
            other registered project.
          </p>
        </div>

        <div>
          {loading && <div className="loading-text">Recalculating impact…</div>}

          {result && !loading && (
            <>
              <div className={`summary-banner ${result.affected_conflicts.length ? "summary-warn" : "summary-ok"}`}>
                {result.summary}
              </div>

              <div className="timeline-shift">
                <span>Original end date: {result.original_end_date}</span>
                <span>→</span>
                <span>
                  New window: <span className="new-date">{result.new_start_date} to {result.new_end_date}</span>
                </span>
              </div>

              <h2 className="section-title">Newly Affected Projects</h2>
              <ConflictAlerts conflicts={result.affected_conflicts} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
