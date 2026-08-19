import React, { useEffect, useState } from "react";
import api, { DEPARTMENT_COLORS } from "../api";
import { t } from "../i18n";

export default function HelplineSection({ lang = "en", isModal = false, onClose }) {
  const [helplines, setHelplines] = useState([]);
  const [filter, setFilter] = useState("All");
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    api.listHelplines().then(setHelplines).catch(() => {
      // Fallback sample data if backend loading
      setHelplines([
        { id: 1, department: "NMC Central Control Room", phone: "1800-233-3764", alt_phone: "0712-2567000", email: "controlroom@nmc.gov.in", hours: "24x7", notes: "Nagpur Municipal Corporation Central Toll-Free Helpline" },
        { id: 2, department: "Water", phone: "1800-233-2288", alt_phone: "0712-6667100", email: "waterhelp@ocwnagpur.com", hours: "24x7 Emergency", notes: "OCW & NMC Water Supply Complaints" },
        { id: 3, department: "Electricity", phone: "1912", alt_phone: "1800-233-3435", email: "customercare@mahadiscom.in", hours: "24x7 Emergency", notes: "MSEDCL Power Outage & Fault Line" },
        { id: 4, department: "Road", phone: "0712-2567000", alt_phone: "0712-2567333", email: "roads@nmcnagpur.gov.in", hours: "9:00 AM - 7:00 PM", notes: "Potholes & Road Repairs" },
        { id: 5, department: "Police Emergency", phone: "112", alt_phone: "100", email: "control.nagpur@mahapolice.gov.in", hours: "24x7", notes: "Nagpur City Police Control" },
        { id: 6, department: "Fire & Disaster Management", phone: "101", alt_phone: "0712-2540299", email: "disaster@nagpur.gov.in", hours: "24x7", notes: "Fire Brigade & Relief Command" },
      ]);
    });
  }, []);

  const copyToClipboard = (phone, id) => {
    navigator.clipboard.writeText(phone);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filtered = helplines.filter(
    (h) => filter === "All" || h.department.toLowerCase().includes(filter.toLowerCase())
  );

  const content = (
    <div>
      <div className="helpline-header" style={{ marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div className="eyebrow" style={{ color: "var(--amber)", fontWeight: 700 }}>EMERGENCY CONTACTS & DIRECTORY</div>
          <h2 className="section-title" style={{ fontSize: 22, marginTop: 4 }}>{t("helpline_title", lang)}</h2>
          <p className="page-subtitle" style={{ fontSize: 13, marginBottom: 0 }}>{t("helpline_subtitle", lang)}</p>
        </div>
        {isModal && (
          <button className="btn btn-secondary btn-small" onClick={onClose}>✕ Close</button>
        )}
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        {["All", "NMC", "Water", "Electricity", "Road", "Gas", "Drainage", "Police", "Fire"].map((dept) => (
          <button
            key={dept}
            onClick={() => setFilter(dept)}
            className={`dept-chip-btn ${filter === dept ? "active" : ""}`}
            style={{
              padding: "5px 12px",
              borderRadius: 20,
              fontSize: 12,
              border: filter === dept ? "1px solid var(--blueprint)" : "1px solid var(--steel-dim)",
              background: filter === dept ? "var(--blueprint-soft)" : "transparent",
              color: filter === dept ? "var(--blueprint-light)" : "var(--steel-light)",
              cursor: "pointer",
              transition: "all 0.2s ease"
            }}
          >
            {dept}
          </button>
        ))}
      </div>

      <div className="helpline-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
        {filtered.map((item) => {
          const accentColor = DEPARTMENT_COLORS[item.department] || "#E8A33D";
          return (
            <div
              key={item.id}
              className="helpline-card card"
              style={{
                borderLeft: `4px solid ${accentColor}`,
                padding: "14px 16px",
                background: "var(--bg-glass)",
                backdropFilter: "blur(10px)"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span className="dept-chip" style={{ fontSize: 11 }}>
                  <span className="dept-dot" style={{ "--dept-color": accentColor }} />
                  {item.department}
                </span>
                <span style={{ fontSize: 11, color: "var(--steel)", fontWeight: 600 }}>{item.hours}</span>
              </div>

              <div style={{ fontSize: 18, fontWeight: 700, fontFamily: "var(--font-mono)", color: "#ffffff", margin: "6px 0" }}>
                📞 {item.phone}
              </div>

              {item.alt_phone && (
                <div style={{ fontSize: 12, color: "var(--steel-light)", marginBottom: 4 }}>
                  Alt: <span style={{ fontFamily: "var(--font-mono)" }}>{item.alt_phone}</span>
                </div>
              )}

              <div style={{ fontSize: 12, color: "var(--steel)", marginBottom: 10, lineHeight: 1.3 }}>
                {item.notes}
              </div>

              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                <a
                  href={`tel:${item.phone.replace(/[^0-9+]/g, "")}`}
                  className="btn btn-primary btn-small"
                  style={{ flex: 1, textDecoration: "none", textAlign: "center" }}
                >
                  {t("call_now", lang)}
                </a>
                <button
                  className="btn btn-secondary btn-small"
                  onClick={() => copyToClipboard(item.phone, item.id)}
                  style={{ flex: 1 }}
                >
                  {copiedId === item.id ? t("copied", lang) : t("copy_num", lang)}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div className="modal-backdrop" onClick={onClose} style={{
        position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
        background: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)",
        zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: 20
      }}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{
          background: "var(--bg-panel)", border: "1px solid var(--border)",
          borderRadius: 14, maxWidth: 900, width: "100%", maxHeight: "90vh", overflowY: "auto", padding: 24
        }}>
          {content}
        </div>
      </div>
    );
  }

  return <div className="card" style={{ marginTop: 20 }}>{content}</div>;
}
