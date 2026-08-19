import React from "react";
import { LANGUAGES, t } from "../i18n";
import { DEPARTMENT_COLORS } from "../api";

export default function Navbar({
  lang,
  onLanguageChange,
  currentUser,
  onOpenAuth,
  onLogout,
  onOpenHelpline,
}) {
  const getRoleLabel = () => {
    if (!currentUser) return t("guest_user", lang);
    if (currentUser.role === "nmc_admin") return t("role_nmc_admin", lang);
    if (currentUser.role === "department")
      return `${currentUser.department} ${t("role_department", lang)}`;
    return t("role_public", lang);
  };

  return (
    <header className="top-navbar" style={{
      display: "flex",
      justify: "space-between",
      alignItems: "center",
      padding: "12px 24px",
      background: "var(--bg-panel)",
      borderBottom: "1px solid var(--border)",
      gap: 16,
      flexWrap: "wrap"
    }}>
      {/* Brand & Subtitle */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div className="brand-mark" style={{
          background: "linear-gradient(135deg, var(--blueprint), #1E4F70)",
          color: "#ffffff",
          width: 36,
          height: 36,
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 800,
          fontSize: 16
        }}>
          CS
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 16, color: "#ffffff", letterSpacing: -0.3 }}>
            CitySync AI <span style={{ fontSize: 11, color: "var(--blueprint-light)", fontWeight: 600, marginLeft: 6 }}>NAGPUR</span>
          </div>
          <div style={{ fontSize: 11, color: "var(--steel)" }}>
            {t("brand_sub", lang)}
          </div>
        </div>
      </div>

      {/* Controls: Language, Helpline, User & Auth */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        {/* Helpline Drawer Trigger */}
        <button
          onClick={onOpenHelpline}
          className="btn btn-secondary btn-small"
          style={{
            border: "1px solid var(--amber)",
            color: "var(--amber)",
            background: "rgba(232, 163, 61, 0.1)",
            display: "flex",
            alignItems: "center",
            gap: 6
          }}
        >
          📞 {t("nav_helplines", lang)}
        </button>

        {/* Multilingual Switcher */}
        <div style={{ display: "flex", alignItems: "center", background: "var(--bg-glass)", border: "1px solid var(--border)", borderRadius: 8, padding: "2px 6px" }}>
          <span style={{ fontSize: 13, marginRight: 6, color: "var(--steel)" }}>🌐</span>
          <select
            value={lang}
            onChange={(e) => onLanguageChange(e.target.value)}
            style={{
              background: "transparent",
              border: "none",
              color: "var(--blueprint-light)",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              outline: "none",
              padding: "4px 2px"
            }}
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code} style={{ background: "var(--bg-panel)", color: "#ffffff" }}>
                {l.name}
              </option>
            ))}
          </select>
        </div>

        {/* User Session Badge */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: 20,
          padding: "4px 12px",
          fontSize: 12
        }}>
          {currentUser?.department && (
            <span className="dept-dot" style={{ "--dept-color": DEPARTMENT_COLORS[currentUser.department] || "var(--blueprint)" }} />
          )}
          <span style={{ fontWeight: 600, color: "#ffffff" }}>
            {currentUser ? currentUser.full_name || currentUser.username : t("guest_user", lang)}
          </span>
          <span style={{
            fontSize: 10,
            background: currentUser?.role === "nmc_admin" ? "var(--red)" : currentUser?.role === "department" ? "var(--blueprint)" : "var(--steel-dim)",
            color: "#ffffff",
            padding: "2px 6px",
            borderRadius: 10,
            fontWeight: 700,
            textTransform: "uppercase"
          }}>
            {getRoleLabel()}
          </span>
        </div>

        {/* Auth Action */}
        {currentUser ? (
          <button onClick={onLogout} className="btn btn-secondary btn-small">
            {t("logout_button", lang)}
          </button>
        ) : (
          <button onClick={onOpenAuth} className="btn btn-primary btn-small">
            {t("login_button", lang)} / {t("signup_button", lang)}
          </button>
        )}
      </div>
    </header>
  );
}
