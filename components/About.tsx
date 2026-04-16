"use client";

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: "120px 2rem",
        background: "#0d1526",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background accent */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(74,111,165,0.4), transparent)",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "center",
        }}>
          {/* Left: Text */}
          <div>
            <span style={{
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#e8730a",
              display: "block",
              marginBottom: "16px",
            }}>
              About SFL
            </span>
            <h2 style={{
              fontSize: "clamp(28px, 4vw, 48px)",
              fontWeight: 800,
              letterSpacing: "-1px",
              color: "#f0f4ff",
              marginBottom: "24px",
              lineHeight: 1.15,
            }}>
              Where craftsmanship meets cutting-edge technology
            </h2>
            <p style={{ color: "#8ba3cc", fontSize: "17px", lineHeight: 1.7, marginBottom: "24px" }}>
              Summit Forge Labs was built on one belief: the best businesses in the world deserve tools that actually work. We combine hands-on precision manufacturing with modern software and AI-first thinking.
            </p>
            <p style={{ color: "#8ba3cc", fontSize: "17px", lineHeight: 1.7, marginBottom: "40px" }}>
              Whether you need a physical prototype turned around fast, a custom app built to spec, or an automation system that runs while you sleep — we build it right the first time.
            </p>

            <div style={{ display: "flex", gap: "40px" }}>
              {[
                { label: "Based in", value: "Calgary, AB" },
                { label: "Focus", value: "Results over process" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <div style={{ fontSize: "20px", fontWeight: 700, color: "#f0f4ff" }}>{value}</div>
                  <div style={{ fontSize: "13px", color: "#4a6080", marginTop: "4px" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Value cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {[
              {
                icon: "⚡",
                title: "Speed Without Compromise",
                desc: "Fast turnarounds, tight tolerances, zero excuses. We move quickly and deliver quality.",
              },
              {
                icon: "🎯",
                title: "Precision First",
                desc: "Every millimeter, every line of code, every workflow node — deliberate and exact.",
              },
              {
                icon: "🔗",
                title: "End-to-End Ownership",
                desc: "We don't pass you off. One team owns the full scope from kickoff to delivery.",
              },
            ].map(({ icon, title, desc }) => (
              <div
                key={title}
                style={{
                  background: "rgba(26,45,79,0.5)",
                  border: "1px solid rgba(74,111,165,0.15)",
                  borderRadius: "16px",
                  padding: "24px 28px",
                  display: "flex",
                  gap: "20px",
                  alignItems: "flex-start",
                  transition: "border-color 0.2s, background 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(74,111,165,0.4)";
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(26,45,79,0.8)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(74,111,165,0.15)";
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(26,45,79,0.5)";
                }}
              >
                <div style={{ fontSize: "28px", lineHeight: 1 }}>{icon}</div>
                <div>
                  <div style={{ fontWeight: 700, color: "#f0f4ff", marginBottom: "6px", fontSize: "16px" }}>{title}</div>
                  <div style={{ color: "#8ba3cc", fontSize: "14px", lineHeight: 1.6 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
