"use client";

interface NavProps {
  scrolled: boolean;
}

export default function Nav({ scrolled }: NavProps) {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 2rem",
        height: "68px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transition: "all 0.3s ease",
        background: scrolled
          ? "rgba(13,21,38,0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(74,111,165,0.2)" : "none",
      }}
    >
      {/* Logo */}
      <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/sfl-logo.png"
          alt="Summit Forge Labs"
          style={{ width: "44px", height: "44px", objectFit: "contain", filter: "drop-shadow(0 0 8px rgba(232,115,10,0.4))" }}
        />
        <span style={{
          fontWeight: 700,
          fontSize: "17px",
          color: "#f0f4ff",
          letterSpacing: "-0.3px",
        }}>
          Summit Forge Labs
        </span>
      </a>

      {/* Links */}
      <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
        {["Services", "Portfolio", "About", "Process"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            style={{
              color: "#8ba3cc",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 500,
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#f0f4ff")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#8ba3cc")}
          >
            {item}
          </a>
        ))}
        <a
          href="#contact"
          style={{
            background: "linear-gradient(135deg, #e8730a, #f5a623)",
            color: "#fff",
            textDecoration: "none",
            padding: "8px 20px",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: 600,
            boxShadow: "0 0 20px rgba(232,115,10,0.3)",
            transition: "opacity 0.2s, transform 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = "0.9";
            e.currentTarget.style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = "1";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          Get in Touch
        </a>
      </div>
    </nav>
  );
}
