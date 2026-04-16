"use client";

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(135deg, #060d1a 0%, #0d1526 40%, #111e35 70%, #0d1526 100%)",
      }}
    >
      {/* Animated background grid */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(74,111,165,0.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(74,111,165,0.08) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
        maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
      }} />

      {/* Glow orbs */}
      <div style={{
        position: "absolute",
        top: "20%",
        left: "15%",
        width: "400px",
        height: "400px",
        background: "radial-gradient(circle, rgba(232,115,10,0.12) 0%, transparent 70%)",
        borderRadius: "50%",
        filter: "blur(40px)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        bottom: "20%",
        right: "15%",
        width: "500px",
        height: "500px",
        background: "radial-gradient(circle, rgba(74,111,165,0.15) 0%, transparent 70%)",
        borderRadius: "50%",
        filter: "blur(60px)",
        pointerEvents: "none",
      }} />

      <div style={{
        position: "relative",
        textAlign: "center",
        maxWidth: "1100px",
        padding: "0 2rem",
        zIndex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}>
        {/* Banner logo */}
        <div style={{
          width: "220px",
          height: "220px",
          marginBottom: "40px",
          position: "relative",
        }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sfl-logo-banner.jpg"
            alt="Summit Forge Labs"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "50%",
              boxShadow: "0 0 80px rgba(232,115,10,0.3), 0 0 160px rgba(74,111,165,0.15)",
              border: "1px solid rgba(232,115,10,0.2)",
            }}
          />
          {/* Glow ring */}
          <div style={{
            position: "absolute",
            inset: "-4px",
            borderRadius: "50%",
            border: "1px solid rgba(232,115,10,0.15)",
            pointerEvents: "none",
          }} />
        </div>
        {/* Badge */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          background: "rgba(232,115,10,0.1)",
          border: "1px solid rgba(232,115,10,0.3)",
          borderRadius: "100px",
          padding: "6px 16px",
          marginBottom: "32px",
          fontSize: "13px",
          fontWeight: 500,
          color: "#f5a623",
          letterSpacing: "0.3px",
        }}>
          <span style={{ width: "6px", height: "6px", background: "#f5a623", borderRadius: "50%", animation: "pulse 2s infinite" }} />
          Now Accepting New Clients
        </div>

        {/* Headline */}
        <h1 style={{
          fontSize: "clamp(42px, 7vw, 80px)",
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: "-2px",
          marginBottom: "28px",
          color: "#f0f4ff",
        }}>
          Build.{" "}
          <span style={{
            background: "linear-gradient(135deg, #e8730a, #f5a623)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>
            Automate.
          </span>
          {" "}Scale.
        </h1>

        {/* Subheadline */}
        <p style={{
          fontSize: "clamp(16px, 2.5vw, 22px)",
          color: "#8ba3cc",
          lineHeight: 1.6,
          maxWidth: "680px",
          margin: "0 auto 48px",
          fontWeight: 400,
        }}>
          Precision 3D printing, custom software, and intelligent AI automation — 
          we give ambitious businesses the tools to operate at the next level.
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href="#contact"
            style={{
              background: "linear-gradient(135deg, #e8730a, #f5a623)",
              color: "#fff",
              textDecoration: "none",
              padding: "16px 36px",
              borderRadius: "12px",
              fontSize: "16px",
              fontWeight: 700,
              boxShadow: "0 0 40px rgba(232,115,10,0.35)",
              transition: "all 0.2s",
              display: "inline-block",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 50px rgba(232,115,10,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 0 40px rgba(232,115,10,0.35)";
            }}
          >
            Start a Project →
          </a>
          <a
            href="#services"
            style={{
              background: "rgba(74,111,165,0.1)",
              border: "1px solid rgba(74,111,165,0.3)",
              color: "#8ba3cc",
              textDecoration: "none",
              padding: "16px 36px",
              borderRadius: "12px",
              fontSize: "16px",
              fontWeight: 600,
              transition: "all 0.2s",
              display: "inline-block",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(74,111,165,0.7)";
              e.currentTarget.style.color = "#f0f4ff";
              e.currentTarget.style.background = "rgba(74,111,165,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(74,111,165,0.3)";
              e.currentTarget.style.color = "#8ba3cc";
              e.currentTarget.style.background = "rgba(74,111,165,0.1)";
            }}
          >
            See Our Work
          </a>
        </div>

        {/* Stats row */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "60px",
          marginTop: "80px",
          flexWrap: "wrap",
        }}>
          {[
            { num: "3", label: "Core Services" },
            { num: "100%", label: "Custom Solutions" },
            { num: "AI-First", label: "Approach" },
          ].map(({ num, label }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{
                fontSize: "32px",
                fontWeight: 800,
                color: "#f0f4ff",
                letterSpacing: "-1px",
              }}>
                {num}
              </div>
              <div style={{ fontSize: "13px", color: "#4a6080", fontWeight: 500, marginTop: "4px" }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute",
        bottom: "32px",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "8px",
        opacity: 0.4,
      }}>
        <span style={{ fontSize: "11px", color: "#8ba3cc", letterSpacing: "2px", textTransform: "uppercase" }}>Scroll</span>
        <div style={{
          width: "1px",
          height: "40px",
          background: "linear-gradient(to bottom, #8ba3cc, transparent)",
        }} />
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}
