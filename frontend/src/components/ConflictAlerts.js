import React from "react";

export default function ConflictAlerts({ conflicts }) {
  if (!conflicts || conflicts.length === 0) {
    return (
      <div className="card empty-state">
        <div className="dot-ok">✓</div>
        <div style={{ fontWeight: 600, color: "var(--ink)", marginBottom: 4 }}>No conflicts detected</div>
        <div>All registered projects are clear of location/timeline overlaps.</div>
      </div>
    );
  }

  return (
    <div>
      {conflicts.map((c, i) => (
        <div key={i} className={`conflict-card sev-${c.severity}`}>
          <span className={`severity-badge severity-${c.severity}`}>{c.severity} risk</span>
          <div className="conflict-title">
            {c.project_a.name} <span style={{ color: "var(--steel)", fontWeight: 400 }}>×</span> {c.project_b.name}
          </div>
          <p className="conflict-reason">{c.reason}</p>
          <div className="conflict-rec">
            <strong>Recommendation:</strong> {c.recommendation}
          </div>
          <div className="conflict-meta">
            <span>~{Math.round(c.distance_meters)}m apart</span>
            <span>{c.overlap_days} day overlap</span>
            <span>{c.project_a.department} / {c.project_b.department}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
