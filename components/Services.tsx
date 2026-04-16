"use client";

const services = [
  {
    id: "3d-printing",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 3L28 9.5V22.5L16 29L4 22.5V9.5L16 3Z" stroke="#e8730a" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M16 3V16M16 16L4 9.5M16 16L28 9.5" stroke="#e8730a" strokeWidth="1.5"/>
        <path d="M16 16V29" stroke="#e8730a" strokeWidth="1.5" strokeDasharray="2 2"/>
        <circle cx="16" cy="16" r="3" fill="#e8730a" opacity="0.6"/>
      </svg>
    ),
    title: "3D Printing",
    subtitle: "Precision Manufacturing",
    description:
      "From rapid prototypes to production-grade parts, we deliver precision 3D printed components with tight tolerances and premium finishes. FDM, resin, and engineering-grade materials available.",
    features: ["Rapid Prototyping", "Production Runs", "Custom Materials", "Post-Processing & Finishing"],
    color: "#e8730a",
    glow: "rgba(232,115,10,0.12)",
    image: "/portfolio-3d-2.jpg",
    imageAlt: "Custom branded 3D printed cradle inserts",
    imageSecondary: "/portfolio-3d-1.jpg",
    imageSecondaryAlt: "Can bus panel bracket assembly CAD",
  },
  {
    id: "app-development",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="3" y="5" width="26" height="18" rx="3" stroke="#4a6fa5" strokeWidth="1.5"/>
        <path d="M12 29H20M16 23V29" stroke="#4a6fa5" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M10 14L13 11L10 8" stroke="#5b8dd9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17 14H22" stroke="#5b8dd9" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "App Development",
    subtitle: "Web & Mobile Software",
    description:
      "Full-stack web and mobile applications built for real-world performance. Clean architecture, modern frameworks, and built to scale — from MVP to enterprise.",
    features: ["Web Applications", "Mobile Apps (iOS & Android)", "API Design & Integration", "UI/UX Design"],
    color: "#4a6fa5",
    glow: "rgba(74,111,165,0.15)",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80",
    imageAlt: "Code on screen",
    imageSecondary: undefined,
    imageSecondaryAlt: undefined,
  },
  {
    id: "ai-automation",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="6" stroke="#7aaeff" strokeWidth="1.5"/>
        <path d="M16 4V7M16 25V28M4 16H7M25 16H28" stroke="#7aaeff" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M8.2 8.2L10.3 10.3M21.7 21.7L23.8 23.8M8.2 23.8L10.3 21.7M21.7 10.3L23.8 8.2" stroke="#7aaeff" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="16" cy="16" r="2" fill="#7aaeff"/>
      </svg>
    ),
    title: "AI Automation & Integration",
    subtitle: "Intelligent Workflows",
    description:
      "Stop doing work that machines can do. We design and deploy AI-powered automation workflows, chatbots, and system integrations that eliminate repetitive tasks and unlock new capabilities.",
    features: ["Workflow Automation", "AI Agent Deployment", "System Integrations", "Custom LLM Applications"],
    color: "#7aaeff",
    glow: "rgba(122,174,255,0.12)",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80",
    imageAlt: "AI neural network visualization",
    imageSecondary: undefined,
    imageSecondaryAlt: undefined,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      style={{
        padding: "120px 2rem",
        background: "linear-gradient(180deg, #0d1526 0%, #060d1a 50%, #0d1526 100%)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Section header */}
        <div style={{ textAlign: "center", marginBottom: "80px" }}>
          <span style={{
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: "#e8730a",
            display: "block",
            marginBottom: "16px",
          }}>
            What We Do
          </span>
          <h2 style={{
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: 800,
            letterSpacing: "-1.5px",
            color: "#f0f4ff",
            marginBottom: "20px",
            lineHeight: 1.1,
          }}>
            Three services. One team.{" "}
            <span style={{
              background: "linear-gradient(135deg, #4a6fa5, #7aaeff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Endless outcomes.
            </span>
          </h2>
          <p style={{ color: "#8ba3cc", fontSize: "18px", maxWidth: "560px", margin: "0 auto", lineHeight: 1.6 }}>
            We bring precision engineering, modern software, and intelligent automation together under one roof.
          </p>
        </div>

        {/* Service cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "80px" }}>
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} reverse={i % 2 !== 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, reverse }: { service: typeof services[0]; reverse: boolean }) {
  return (
    <div style={{
      display: "flex",
      flexDirection: reverse ? "row-reverse" : "row",
      gap: "60px",
      alignItems: "center",
      flexWrap: "wrap",
    }}>
      {/* Image side */}
      {service.imageSecondary ? (
        <div style={{ flex: "1 1 400px", display: "flex", flexDirection: "column", gap: "12px" }}>
          {[{ src: service.image, alt: service.imageAlt }, { src: service.imageSecondary, alt: service.imageSecondaryAlt ?? "" }].map(({ src, alt }) => (
            <div key={src} style={{
              borderRadius: "16px",
              overflow: "hidden",
              position: "relative",
              aspectRatio: "16/9",
              background: "#111e35",
              boxShadow: `0 0 40px ${service.glow}`,
              border: "1px solid rgba(232,115,10,0.15)",
            }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={alt} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.8, transition: "opacity 0.3s, transform 0.3s" }}
                onMouseEnter={(e) => { (e.target as HTMLImageElement).style.opacity = "1"; (e.target as HTMLImageElement).style.transform = "scale(1.03)"; }}
                onMouseLeave={(e) => { (e.target as HTMLImageElement).style.opacity = "0.8"; (e.target as HTMLImageElement).style.transform = "scale(1)"; }}
              />
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${service.glow} 0%, transparent 60%)`, pointerEvents: "none" }} />
            </div>
          ))}
        </div>
      ) : (
        <div style={{
          flex: "1 1 400px",
          borderRadius: "20px",
          overflow: "hidden",
          position: "relative",
          aspectRatio: "16/10",
          background: "#111e35",
          boxShadow: `0 0 60px ${service.glow}`,
          border: `1px solid rgba(${service.color === "#4a6fa5" ? "74,111,165" : "122,174,255"},0.15)`,
        }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={service.image} alt={service.imageAlt}
            style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.75, transition: "opacity 0.3s, transform 0.3s" }}
            onMouseEnter={(e) => { (e.target as HTMLImageElement).style.opacity = "0.95"; (e.target as HTMLImageElement).style.transform = "scale(1.03)"; }}
            onMouseLeave={(e) => { (e.target as HTMLImageElement).style.opacity = "0.75"; (e.target as HTMLImageElement).style.transform = "scale(1)"; }}
          />
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${service.glow} 0%, transparent 60%)`, pointerEvents: "none" }} />
        </div>
      )}

      {/* Text side */}
      <div style={{ flex: "1 1 380px" }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          marginBottom: "20px",
        }}>
          <div style={{
            width: "56px",
            height: "56px",
            background: `${service.glow}`,
            border: `1px solid ${service.color}30`,
            borderRadius: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            {service.icon}
          </div>
          <div>
            <div style={{ fontSize: "12px", color: service.color, fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "2px" }}>
              {service.subtitle}
            </div>
            <h3 style={{ fontSize: "28px", fontWeight: 800, color: "#f0f4ff", letterSpacing: "-0.5px", margin: 0 }}>
              {service.title}
            </h3>
          </div>
        </div>

        <p style={{ color: "#8ba3cc", fontSize: "16px", lineHeight: 1.7, marginBottom: "28px" }}>
          {service.description}
        </p>

        <ul style={{ listStyle: "none", padding: 0, margin: "0 0 32px", display: "flex", flexDirection: "column", gap: "10px" }}>
          {service.features.map((f) => (
            <li key={f} style={{ display: "flex", alignItems: "center", gap: "10px", color: "#b0c4de", fontSize: "15px" }}>
              <span style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: service.color,
                flexShrink: 0,
              }} />
              {f}
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            color: service.color,
            textDecoration: "none",
            fontWeight: 600,
            fontSize: "15px",
            transition: "gap 0.2s",
            borderBottom: `1px solid ${service.color}40`,
            paddingBottom: "2px",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.gap = "14px"; }}
          onMouseLeave={(e) => { e.currentTarget.style.gap = "8px"; }}
        >
          Get a Quote →
        </a>
      </div>
    </div>
  );
}
