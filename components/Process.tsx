"use client";

const steps = [
  { num: "01", title: "Discovery Call", desc: "We get into the details of what you need, what you've tried, and what success actually looks like for your project." },
  { num: "02", title: "Scoped Proposal", desc: "You get a clear, itemized proposal — timeline, deliverables, and cost. No guesswork, no vague estimates." },
  { num: "03", title: "Build & Iterate", desc: "We build in focused sprints with regular check-ins. You're never in the dark about where things stand." },
  { num: "04", title: "Deliver & Support", desc: "We ship clean, documented work and stick around to make sure it actually runs the way it's supposed to." },
];

export default function Process() {
  return (
    <section
      id="process"
      style={{
        padding: "120px 2rem",
        background: "linear-gradient(180deg, #0d1526 0%, #060d1a 100%)",
        position: "relative",
      }}
    >
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(232,115,10,0.3), transparent)",
      }} />

      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "72px" }}>
          <span style={{
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: "#e8730a",
            display: "block",
            marginBottom: "16px",
          }}>
            How It Works
          </span>
          <h2 style={{
            fontSize: "clamp(28px, 4.5vw, 48px)",
            fontWeight: 800,
            letterSpacing: "-1px",
            color: "#f0f4ff",
            lineHeight: 1.1,
          }}>
            Simple process. Serious results.
          </h2>
        </div>

        {/* Steps grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "32px",
          position: "relative",
        }}>
          {steps.map((step, i) => (
            <div
              key={step.num}
              style={{
                background: "rgba(17,30,53,0.7)",
                border: "1px solid rgba(74,111,165,0.15)",
                borderRadius: "20px",
                padding: "36px 28px",
                position: "relative",
                transition: "border-color 0.2s, transform 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(232,115,10,0.3)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(74,111,165,0.15)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              }}
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div style={{
                  position: "absolute",
                  top: "48px",
                  right: "-16px",
                  width: "32px",
                  height: "1px",
                  background: "linear-gradient(90deg, rgba(74,111,165,0.4), transparent)",
                  display: "none", // hide on small; show on large via media query
                }} />
              )}

              <div style={{
                fontSize: "48px",
                fontWeight: 900,
                background: "linear-gradient(135deg, rgba(232,115,10,0.15), rgba(232,115,10,0.05))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                letterSpacing: "-2px",
                lineHeight: 1,
                marginBottom: "20px",
                color: "rgba(232,115,10,0.2)",
              }}>
                {step.num}
              </div>
              <h3 style={{
                fontSize: "18px",
                fontWeight: 700,
                color: "#f0f4ff",
                marginBottom: "12px",
              }}>
                {step.title}
              </h3>
              <p style={{ color: "#8ba3cc", fontSize: "14px", lineHeight: 1.65 }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
