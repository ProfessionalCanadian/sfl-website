"use client";

const shots = [
  { src: "/ws-1.jpg", alt: "QIDI Q2 printer with active workbench", caption: "QIDI Q2 — running daily" },
  { src: "/ws-6.jpg", alt: "Printer and bench wide shot with client parts", caption: "Full production layout" },
  { src: "/ws-4.jpg", alt: "Active bench with multiple client projects", caption: "Multi-client production day" },
  { src: "/ws-3.jpg", alt: "SFL-branded parts with Bosch tool fitting", caption: "Fitting & QA in progress" },
  { src: "/ws-5.jpg", alt: "Bosch part fitting with Mitutoyo calipers", caption: "Precision measurement" },
  { src: "/ws-2.jpg", alt: "Bosch tool holder fitting closeup", caption: "Tight tolerance fit check" },
];

export default function Workshop() {
  return (
    <section
      style={{
        padding: "80px 2rem",
        background: "#060d1a",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(74,111,165,0.3), transparent)",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: "36px",
          flexWrap: "wrap",
          gap: "12px",
        }}>
          <div>
            <span style={{
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#e8730a",
              display: "block",
              marginBottom: "8px",
            }}>
              The Lab
            </span>
            <h2 style={{
              fontSize: "clamp(24px, 3.5vw, 36px)",
              fontWeight: 800,
              letterSpacing: "-0.8px",
              color: "#f0f4ff",
              margin: 0,
              lineHeight: 1.1,
            }}>
              Built from scratch. Run with precision.
            </h2>
          </div>
          <p style={{
            color: "#8ba3cc",
            fontSize: "14px",
            maxWidth: "300px",
            lineHeight: 1.6,
            margin: 0,
            textAlign: "right",
          }}>
            A real workshop running real projects — not a render farm.
          </p>
        </div>

        {/* Masonry-style grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gridTemplateRows: "auto auto",
          gap: "12px",
        }}>
          {/* Featured — spans 2 cols */}
          <div style={{
            gridColumn: "span 2",
            borderRadius: "16px",
            overflow: "hidden",
            aspectRatio: "16/9",
            background: "#111e35",
            border: "1px solid rgba(74,111,165,0.12)",
            position: "relative",
          }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={shots[0].src}
              alt={shots[0].alt}
              style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.85, transition: "opacity 0.3s, transform 0.4s" }}
              onMouseEnter={(e) => { (e.target as HTMLImageElement).style.opacity = "1"; (e.target as HTMLImageElement).style.transform = "scale(1.02)"; }}
              onMouseLeave={(e) => { (e.target as HTMLImageElement).style.opacity = "0.85"; (e.target as HTMLImageElement).style.transform = "scale(1)"; }}
            />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "32px 20px 14px", background: "linear-gradient(to top, rgba(6,13,26,0.9) 0%, transparent 100%)" }}>
              <div style={{ fontSize: "13px", color: "#8ba3cc" }}>{shots[0].caption}</div>
            </div>
          </div>

          {/* Right tall — 1 col, 1 row */}
          <div style={{
            gridColumn: "3",
            gridRow: "1 / 3",
            borderRadius: "16px",
            overflow: "hidden",
            background: "#111e35",
            border: "1px solid rgba(74,111,165,0.12)",
            position: "relative",
          }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={shots[1].src}
              alt={shots[1].alt}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", opacity: 0.85, transition: "opacity 0.3s, transform 0.4s" }}
              onMouseEnter={(e) => { (e.target as HTMLImageElement).style.opacity = "1"; (e.target as HTMLImageElement).style.transform = "scale(1.03)"; }}
              onMouseLeave={(e) => { (e.target as HTMLImageElement).style.opacity = "0.85"; (e.target as HTMLImageElement).style.transform = "scale(1)"; }}
            />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "32px 16px 14px", background: "linear-gradient(to top, rgba(6,13,26,0.9) 0%, transparent 100%)" }}>
              <div style={{ fontSize: "13px", color: "#8ba3cc" }}>{shots[1].caption}</div>
            </div>
          </div>

          {/* Bottom row — 4 small cards in 2 cols */}
          <div style={{ gridColumn: "span 2", display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "12px" }}>
            {shots.slice(2).map((shot) => (
              <div
                key={shot.src}
                style={{
                  borderRadius: "12px",
                  overflow: "hidden",
                  aspectRatio: "1/1",
                  background: "#111e35",
                  border: "1px solid rgba(74,111,165,0.1)",
                  position: "relative",
                  cursor: "pointer",
                  transition: "border-color 0.2s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(232,115,10,0.25)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(74,111,165,0.1)"; }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={shot.src}
                  alt={shot.alt}
                  style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.75, transition: "opacity 0.3s, transform 0.3s" }}
                  onMouseEnter={(e) => { (e.target as HTMLImageElement).style.opacity = "1"; (e.target as HTMLImageElement).style.transform = "scale(1.08)"; }}
                  onMouseLeave={(e) => { (e.target as HTMLImageElement).style.opacity = "0.75"; (e.target as HTMLImageElement).style.transform = "scale(1)"; }}
                />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px 10px 8px", background: "linear-gradient(to top, rgba(6,13,26,0.9) 0%, transparent 100%)" }}>
                  <div style={{ fontSize: "11px", color: "#8ba3cc", lineHeight: 1.3 }}>{shot.caption}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
