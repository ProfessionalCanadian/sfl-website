"use client";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#060d1a",
        borderTop: "1px solid rgba(74,111,165,0.15)",
        padding: "48px 2rem",
      }}
    >
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "24px",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sfl-logo.png" alt="SFL" style={{ width: "40px", height: "40px", objectFit: "contain", filter: "drop-shadow(0 0 6px rgba(232,115,10,0.3))" }} />
          <span style={{ fontWeight: 700, color: "#f0f4ff", fontSize: "15px" }}>Summit Forge Labs</span>
        </div>

        {/* Links */}
        <div style={{ display: "flex", gap: "32px" }}>
          {[
            { label: "Services", href: "#services" },
            { label: "About", href: "#about" },
            { label: "Contact", href: "#contact" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              style={{ color: "#4a6080", textDecoration: "none", fontSize: "14px", transition: "color 0.2s" }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#8ba3cc"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "#4a6080"; }}
            >
              {label}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div style={{ color: "#4a6080", fontSize: "13px" }}>
          © {new Date().getFullYear()} Summit Forge Labs. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
