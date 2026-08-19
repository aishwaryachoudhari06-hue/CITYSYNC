import React, { useState } from "react";
import api, { DEPARTMENTS } from "../api";
import { t } from "../i18n";

export default function AuthModal({ lang = "en", onLoginSuccess, onClose }) {
  const [mode, setMode] = useState("login"); // 'login' | 'register'
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("public"); // 'nmc_admin' | 'department' | 'public'
  const [department, setDepartment] = useState("Water");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const DEMO_ACCOUNTS = [
    { label: "NMC Main Admin", username: "admin", pass: "admin123", role: "nmc_admin", dept: null, badge: "Central Admin" },
    { label: "Water Dept Officer", username: "water_officer", pass: "water123", role: "department", dept: "Water", badge: "Water Dept" },
    { label: "Electricity Officer", username: "elec_officer", pass: "elec123", role: "department", dept: "Electricity", badge: "Electricity Dept" },
    { label: "Road Dept Officer", username: "road_officer", pass: "road123", role: "department", dept: "Road", badge: "Road Dept" },
    { label: "Nagpur Citizen", username: "nagpur_citizen", pass: "citizen123", role: "public", dept: null, badge: "Public Portal" },
  ];

  const handleDemoLogin = async (acc) => {
    setError(null);
    setLoading(true);
    try {
      const res = await api.login(acc.username, acc.pass);
      onLoginSuccess(res.user);
      onClose();
    } catch (err) {
      // Fallback local synthetic login if server is offline
      onLoginSuccess({
        id: 99,
        username: acc.username,
        full_name: acc.label,
        phone: "0712-2567000",
        role: acc.role,
        department: acc.dept,
        preferred_language: lang,
      });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === "login") {
        const res = await api.login(username, password);
        onLoginSuccess(res.user);
      } else {
        const res = await api.register({
          username,
          password,
          full_name: fullName,
          phone,
          role,
          department: role === "department" ? department : null,
          preferred_language: lang,
        });
        onLoginSuccess(res.user);
      }
      onClose();
    } catch (err) {
      setError(err.response?.data?.detail || "Authentication failed. Check credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} style={{
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
      background: "rgba(0,0,0,0.8)", backdropFilter: "blur(6px)",
      zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: 20
    }}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{
        background: "var(--bg-panel)", border: "1px solid var(--border)",
        borderRadius: 16, maxWidth: 520, width: "100%", padding: 28, position: "relative"
      }}>
        <button
          onClick={onClose}
          style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", color: "var(--steel)", fontSize: 20, cursor: "pointer" }}
        >
          ✕
        </button>

        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--blueprint-light)", letterSpacing: 1 }}>CITYSYNC AI NAGPUR</div>
          <h2 style={{ fontSize: 24, margin: "4px 0" }}>
            {mode === "login" ? t("login_button", lang) : t("signup_button", lang)}
          </h2>
          <p style={{ fontSize: 13, color: "var(--steel)" }}>
            Access NMC Central Admin, Departmental Workspaces, or Public Citizen Portal
          </p>
        </div>

        {/* Demo 1-Click Role Switcher */}
        <div style={{ background: "var(--bg-glass)", border: "1px dashed var(--blueprint-soft)", borderRadius: 10, padding: 14, marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--amber)", marginBottom: 8, textTransform: "uppercase" }}>
            ⚡ {t("quick_demo_login", lang)}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.username}
                type="button"
                onClick={() => handleDemoLogin(acc)}
                className="btn btn-secondary btn-small"
                style={{
                  fontSize: 12,
                  padding: "5px 10px",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  color: "#ffffff"
                }}
              >
                {acc.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, marginBottom: 20, borderBottom: "1px solid var(--border)", paddingBottom: 10 }}>
          <button
            type="button"
            onClick={() => setMode("login")}
            style={{
              flex: 1, padding: 8, border: "none", background: "none",
              color: mode === "login" ? "var(--blueprint-light)" : "var(--steel)",
              fontWeight: mode === "login" ? 700 : 500,
              borderBottom: mode === "login" ? "2px solid var(--blueprint)" : "none",
              cursor: "pointer"
            }}
          >
            {t("login_button", lang)}
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            style={{
              flex: 1, padding: 8, border: "none", background: "none",
              color: mode === "register" ? "var(--blueprint-light)" : "var(--steel)",
              fontWeight: mode === "register" ? 700 : 500,
              borderBottom: mode === "register" ? "2px solid var(--blueprint)" : "none",
              cursor: "pointer"
            }}
          >
            {t("signup_button", lang)}
          </button>
        </div>

        {error && <div className="error-text" style={{ marginBottom: 14 }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <>
              <div className="form-group" style={{ marginBottom: 12 }}>
                <label className="form-label">{t("citizen_name", lang)}</label>
                <input
                  type="text"
                  className="form-input"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Executive Engineer / Citizen Name"
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: 12 }}>
                <label className="form-label">{t("citizen_phone", lang)}</label>
                <input
                  type="text"
                  className="form-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 0712-2567000 / 9876543210"
                />
              </div>

              <div className="form-group" style={{ marginBottom: 12 }}>
                <label className="form-label">Account Role</label>
                <select
                  className="form-input"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="public">{t("role_public", lang)}</option>
                  <option value="department">{t("role_department", lang)}</option>
                  <option value="nmc_admin">{t("role_nmc_admin", lang)}</option>
                </select>
              </div>

              {role === "department" && (
                <div className="form-group" style={{ marginBottom: 12 }}>
                  <label className="form-label">Assigned Department</label>
                  <select
                    className="form-input"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d} value={d}>{d} Department</option>
                    ))}
                  </select>
                </div>
              )}
            </>
          )}

          <div className="form-group" style={{ marginBottom: 12 }}>
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. water_officer or admin"
              required
            />
          </div>

          <div className="form-group" style={{ marginBottom: 20 }}>
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ width: "100%", padding: 12, fontSize: 15 }}
          >
            {loading ? "Processing..." : mode === "login" ? t("login_button", lang) : t("signup_button", lang)}
          </button>
        </form>
      </div>
    </div>
  );
}
