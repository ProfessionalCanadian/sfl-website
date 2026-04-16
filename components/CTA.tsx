"use client";

export default function CTA() {
  return (
    <section
      id="contact"
      style={{
        padding: "120px 2rem",
        background: "#0d1526",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "700px",
        height: "400px",
        background: "radial-gradient(ellipse, rgba(232,115,10,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{
        maxWidth: "760px",
        margin: "0 auto",
        textAlign: "center",
        position: "relative",
      }}>
        <span style={{
          fontSize: "12px",
          fontWeight: 600,
          letterSpacing: "3px",
          textTransform: "uppercase",
          color: "#e8730a",
          display: "block",
          marginBottom: "20px",
        }}>
          Get Started
        </span>

        <h2 style={{
          fontSize: "clamp(32px, 5vw, 56px)",
          fontWeight: 800,
          letterSpacing: "-1.5px",
          color: "#f0f4ff",
          marginBottom: "24px",
          lineHeight: 1.1,
        }}>
          Ready to build something that actually works?
        </h2>

        <p style={{
          color: "#8ba3cc",
          fontSize: "18px",
          lineHeight: 1.6,
          marginBottom: "48px",
          maxWidth: "560px",
          margin: "0 auto 48px",
        }}>
          Tell us what you&apos;re working on. We&apos;ll cut through the noise and figure out the fastest path to making it real.
        </p>

        {/* Contact form */}
        <ContactForm />

        <p style={{ marginTop: "24px", color: "#4a6080", fontSize: "13px" }}>
          Or reach us directly at{" "}
          <a
            href="mailto:hello@summitforgelabs.ca"
            style={{ color: "#8ba3cc", textDecoration: "underline" }}
          >
            hello@summitforgelabs.ca
          </a>
        </p>
      </div>
    </section>
  );
}

function ContactForm() {
  const inputStyle = {
    width: "100%",
    background: "rgba(17,30,53,0.8)",
    border: "1px solid rgba(74,111,165,0.25)",
    borderRadius: "10px",
    padding: "14px 18px",
    color: "#f0f4ff",
    fontSize: "15px",
    outline: "none",
    fontFamily: "inherit",
    transition: "border-color 0.2s",
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        alert("Thanks! We'll be in touch shortly.");
      }}
      style={{
        background: "rgba(17,30,53,0.6)",
        border: "1px solid rgba(74,111,165,0.2)",
        borderRadius: "20px",
        padding: "40px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        textAlign: "left",
      }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <div>
          <label style={{ fontSize: "13px", color: "#8ba3cc", fontWeight: 500, display: "block", marginBottom: "6px" }}>
            Name
          </label>
          <input
            type="text"
            placeholder="Your name"
            required
            style={inputStyle}
            onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(232,115,10,0.5)"; }}
            onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(74,111,165,0.25)"; }}
          />
        </div>
        <div>
          <label style={{ fontSize: "13px", color: "#8ba3cc", fontWeight: 500, display: "block", marginBottom: "6px" }}>
            Email
          </label>
          <input
            type="email"
            placeholder="your@email.com"
            required
            style={inputStyle}
            onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(232,115,10,0.5)"; }}
            onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(74,111,165,0.25)"; }}
          />
        </div>
      </div>

      <div>
        <label style={{ fontSize: "13px", color: "#8ba3cc", fontWeight: 500, display: "block", marginBottom: "6px" }}>
          Service Needed
        </label>
        <select
          style={{ ...inputStyle, cursor: "pointer" }}
          onFocus={(e) => { (e.target as HTMLSelectElement).style.borderColor = "rgba(232,115,10,0.5)"; }}
          onBlur={(e) => { (e.target as HTMLSelectElement).style.borderColor = "rgba(74,111,165,0.25)"; }}
        >
          <option value="">Select a service...</option>
          <option value="3d-printing">3D Printing</option>
          <option value="app-development">App Development</option>
          <option value="ai-automation">AI Automation & Integration</option>
          <option value="multiple">Multiple / Not Sure</option>
        </select>
      </div>

      <div>
        <label style={{ fontSize: "13px", color: "#8ba3cc", fontWeight: 500, display: "block", marginBottom: "6px" }}>
          Tell us about your project
        </label>
        <textarea
          placeholder="What are you building? What problem are you solving?"
          rows={4}
          required
          style={{ ...inputStyle, resize: "vertical" }}
          onFocus={(e) => { (e.target as HTMLTextAreaElement).style.borderColor = "rgba(232,115,10,0.5)"; }}
          onBlur={(e) => { (e.target as HTMLTextAreaElement).style.borderColor = "rgba(74,111,165,0.25)"; }}
        />
      </div>

      <button
        type="submit"
        style={{
          background: "linear-gradient(135deg, #e8730a, #f5a623)",
          color: "#fff",
          border: "none",
          padding: "16px 32px",
          borderRadius: "10px",
          fontSize: "16px",
          fontWeight: 700,
          cursor: "pointer",
          boxShadow: "0 0 30px rgba(232,115,10,0.3)",
          transition: "all 0.2s",
          fontFamily: "inherit",
          marginTop: "4px",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)";
          (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 40px rgba(232,115,10,0.5)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
          (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 30px rgba(232,115,10,0.3)";
        }}
      >
        Send Message →
      </button>
    </form>
  );
}
