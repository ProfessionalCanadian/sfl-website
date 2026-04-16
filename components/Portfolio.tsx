"use client";

const prints = [
  {
    src: "/portfolio-3d-4.jpg",
    title: "Corporate Client",
    desc: "Custom branded desk display stand — SFL logo embossed on base",
    tag: "Promotional Product",
  },
  {
    src: "/portfolio-3d-5.jpg",
    title: "Multi-Client Desk Organizer",
    desc: "Multiple corporate clients — multi-color branded pen & card holder with embossed logos",
    tag: "Promotional Product",
  },
  {
    src: "/portfolio-3d-3.jpg",
    title: "Card Holder — Production Run",
    desc: "High-volume batch of uniform card display stands with premium matte finish",
    tag: "Production Run",
  },
  {
    src: "/portfolio-3d-2.jpg",
    title: "Branded Cradle Inserts",
    desc: "Custom-fit tool cradle inserts with client-branded embossed logos",
    tag: "Custom Hardware",
  },
  {
    src: "/portfolio-3d-1.jpg",
    title: "Can Bus Panel Assembly",
    desc: "Multi-component bracket assembly — precision fit, engineered tolerances",
    tag: "Industrial Part",
  },
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      style={{
        padding: "100px 2rem",
        background: "linear-gradient(180deg, #060d1a 0%, #0d1526 100%)",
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

      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <span style={{
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: "#e8730a",
            display: "block",
            marginBottom: "16px",
          }}>
            Portfolio
          </span>
          <h2 style={{
            fontSize: "clamp(28px, 4.5vw, 48px)",
            fontWeight: 800,
            letterSpacing: "-1px",
            color: "#f0f4ff",
            lineHeight: 1.1,
            marginBottom: "16px",
          }}>
            Real work. Real clients.
          </h2>
          <p style={{ color: "#8ba3cc", fontSize: "17px", maxWidth: "480px", margin: "0 auto", lineHeight: 1.6 }}>
            Every piece shipped is a production-quality part designed and printed in-house.
          </p>
        </div>

        {/* Featured item — full width */}
        <div style={{
          borderRadius: "20px",
          overflow: "hidden",
          position: "relative",
          marginBottom: "20px",
          background: "#111e35",
          border: "1px solid rgba(232,115,10,0.15)",
          boxShadow: "0 0 60px rgba(232,115,10,0.08)",
          cursor: "pointer",
          aspectRatio: "21/9",
        }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={prints[0].src}
            alt={prints[0].title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 30%",
              opacity: 0.85,
              transition: "opacity 0.3s, transform 0.4s",
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLImageElement).style.opacity = "1";
              (e.target as HTMLImageElement).style.transform = "scale(1.02)";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLImageElement).style.opacity = "0.85";
              (e.target as HTMLImageElement).style.transform = "scale(1)";
            }}
          />
          {/* Caption overlay */}
          <div style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "40px 32px 28px",
            background: "linear-gradient(to top, rgba(6,13,26,0.95) 0%, transparent 100%)",
          }}>
            <span style={{
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "#e8730a",
              background: "rgba(232,115,10,0.15)",
              border: "1px solid rgba(232,115,10,0.3)",
              borderRadius: "100px",
              padding: "3px 10px",
              marginBottom: "8px",
              display: "inline-block",
            }}>
              {prints[0].tag}
            </span>
            <h3 style={{ fontSize: "22px", fontWeight: 700, color: "#f0f4ff", margin: "8px 0 6px" }}>
              {prints[0].title}
            </h3>
            <p style={{ color: "#8ba3cc", fontSize: "14px" }}>{prints[0].desc}</p>
          </div>
        </div>

        {/* Grid — 4 items */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "20px",
        }}>
          {prints.slice(1).map((item) => (
            <div
              key={item.src}
              style={{
                borderRadius: "16px",
                overflow: "hidden",
                position: "relative",
                background: "#111e35",
                border: "1px solid rgba(74,111,165,0.12)",
                cursor: "pointer",
                aspectRatio: "4/3",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(232,115,10,0.3)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(74,111,165,0.12)";
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: 0.8,
                  transition: "opacity 0.3s, transform 0.3s",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLImageElement).style.opacity = "1";
                  (e.target as HTMLImageElement).style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLImageElement).style.opacity = "0.8";
                  (e.target as HTMLImageElement).style.transform = "scale(1)";
                }}
              />
              {/* Caption */}
              <div style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "32px 20px 16px",
                background: "linear-gradient(to top, rgba(6,13,26,0.95) 0%, transparent 100%)",
              }}>
                <span style={{
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "#e8730a",
                  display: "block",
                  marginBottom: "4px",
                }}>
                  {item.tag}
                </span>
                <div style={{ fontSize: "15px", fontWeight: 700, color: "#f0f4ff" }}>{item.title}</div>
                <div style={{ fontSize: "12px", color: "#8ba3cc", marginTop: "3px", lineHeight: 1.4 }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Part Reproduction section */}
        <div style={{ marginTop: "64px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "28px" }}>
            <div style={{ height: "1px", flex: 1, background: "rgba(74,111,165,0.15)" }} />
            <span style={{
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "#7aaeff",
              whiteSpace: "nowrap",
            }}>Part Reproduction & Replacement</span>
            <div style={{ height: "1px", flex: 1, background: "rgba(74,111,165,0.15)" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            {/* Workshop shot — featured */}
            <div style={{
              borderRadius: "16px",
              overflow: "hidden",
              position: "relative",
              aspectRatio: "4/3",
              background: "#111e35",
              border: "1px solid rgba(122,174,255,0.15)",
              boxShadow: "0 0 40px rgba(122,174,255,0.06)",
              gridRow: "span 1",
            }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/portfolio-3d-7.jpg" alt="SFL workshop in action"
                style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.85, transition: "opacity 0.3s, transform 0.3s" }}
                onMouseEnter={(e) => { (e.target as HTMLImageElement).style.opacity = "1"; (e.target as HTMLImageElement).style.transform = "scale(1.03)"; }}
                onMouseLeave={(e) => { (e.target as HTMLImageElement).style.opacity = "0.85"; (e.target as HTMLImageElement).style.transform = "scale(1)"; }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(6,13,26,0.9) 0%, transparent 50%)", pointerEvents: "none" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "28px 20px 16px" }}>
                <span style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: "#7aaeff", display: "block", marginBottom: "4px" }}>In The Lab</span>
                <div style={{ fontSize: "15px", fontWeight: 700, color: "#f0f4ff" }}>Active Production Floor</div>
                <div style={{ fontSize: "12px", color: "#8ba3cc", marginTop: "3px" }}>Multiple client projects running in parallel — corporate & industrial clients</div>
              </div>
            </div>

            {/* Bolt reproduction */}
            <div style={{
              borderRadius: "16px",
              overflow: "hidden",
              position: "relative",
              aspectRatio: "4/3",
              background: "#111e35",
              border: "1px solid rgba(122,174,255,0.15)",
            }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/portfolio-3d-6.jpg" alt="Original vs reproduced bolt"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", opacity: 0.85, transition: "opacity 0.3s, transform 0.3s" }}
                onMouseEnter={(e) => { (e.target as HTMLImageElement).style.opacity = "1"; (e.target as HTMLImageElement).style.transform = "scale(1.04)"; }}
                onMouseLeave={(e) => { (e.target as HTMLImageElement).style.opacity = "0.85"; (e.target as HTMLImageElement).style.transform = "scale(1)"; }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(6,13,26,0.9) 0%, transparent 50%)", pointerEvents: "none" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "28px 20px 16px" }}>
                <span style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", color: "#7aaeff", display: "block", marginBottom: "4px" }}>Part Reproduction</span>
                <div style={{ fontSize: "15px", fontWeight: 700, color: "#f0f4ff" }}>Discontinued & Hard-to-Find Parts</div>
                <div style={{ fontSize: "12px", color: "#8ba3cc", marginTop: "3px" }}>Original vs reproduction — fraction of the cost, same fit and function</div>
              </div>
            </div>
          </div>

          {/* Callout banner */}
          <div style={{
            marginTop: "20px",
            background: "rgba(122,174,255,0.05)",
            border: "1px solid rgba(122,174,255,0.15)",
            borderRadius: "14px",
            padding: "20px 28px",
            display: "flex",
            alignItems: "center",
            gap: "16px",
            flexWrap: "wrap",
          }}>
            <span style={{ fontSize: "22px" }}>🔩</span>
            <div style={{ flex: 1, minWidth: "200px" }}>
              <div style={{ fontWeight: 700, color: "#f0f4ff", fontSize: "15px" }}>Can&apos;t find the part? We&apos;ll make it.</div>
              <div style={{ color: "#8ba3cc", fontSize: "13px", marginTop: "3px" }}>Send us the original or measurements — we reverse engineer and reproduce at a fraction of OEM cost.</div>
            </div>
            <a href="#contact" style={{
              background: "rgba(122,174,255,0.1)",
              border: "1px solid rgba(122,174,255,0.3)",
              color: "#7aaeff",
              textDecoration: "none",
              padding: "10px 22px",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: 600,
              whiteSpace: "nowrap",
              transition: "all 0.2s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(122,174,255,0.2)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(122,174,255,0.1)"; }}
            >Get a Quote →</a>
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center", marginTop: "48px" }}>
          <a
            href="#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(232,115,10,0.08)",
              border: "1px solid rgba(232,115,10,0.25)",
              color: "#f5a623",
              textDecoration: "none",
              padding: "14px 32px",
              borderRadius: "10px",
              fontSize: "15px",
              fontWeight: 600,
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(232,115,10,0.15)";
              e.currentTarget.style.borderColor = "rgba(232,115,10,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(232,115,10,0.08)";
              e.currentTarget.style.borderColor = "rgba(232,115,10,0.25)";
            }}
          >
            Want something like this? Let&apos;s talk →
          </a>
        </div>
      </div>
    </section>
  );
}
