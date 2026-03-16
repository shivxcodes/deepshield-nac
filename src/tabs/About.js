import React from "react";
import { C, F, cardStyle, captionStyle } from "../data";

const SECTIONS = [
  {
    icon: "🧠", title: "What Is This Project?", color: "#1a4a8a",
    items: [
      { type: "para", text: "This is a Smart AI-Powered Security System for college networks. Instead of a fixed password lock, it uses Deep Learning (AI) to dynamically watch every student's behaviour and decide their access level in real time — every single second." },
      { type: "para", text: "Every login, download, lab entry, and portal visit is captured and scored. If behaviour looks suspicious — bulk downloads at 3AM, repeated failed logins — the AI immediately restricts or blocks that student's access." },
      { type: "box", bg: "#f0fdf4", border: "#bbf7d0", label: "Simple Analogy:", labelColor: "#166534", text: "Think of it as a tireless security guard who watches 22+ students simultaneously, learns from every event, and makes smarter decisions every single day." },
    ],
  },
  {
    icon: "⚙️", title: "How Does It Work? (Step by Step)", color: "#6d28d9",
    items: [
      { type: "step", n: "01", t: "Data Collection",    d: "Every login, file download, lab entry, and failed authentication is recorded as a real-time event." },
      { type: "step", n: "02", t: "Feature Extraction", d: "Raw events are converted into 6 behavioural signals: login frequency, off-hours access, failed auths, data volume, resource diversity, velocity anomaly." },
      { type: "step", n: "03", t: "LSTM Deep Learning", d: "The neural network (LSTM + Attention) processes these signals and outputs a Risk Score (0–100) in under 50ms on AWS SageMaker." },
      { type: "step", n: "04", t: "Adaptive Decision",  d: "Score 0–27 → Full Access. 28–59 → Limited. 60–81 → Restricted. 82–100 → Blocked instantly." },
      { type: "step", n: "05", t: "Policy Enforcement", d: "MFA prompts, geo-fencing, session timeouts, and alerts fire automatically based on AI decision." },
      { type: "step", n: "06", t: "Continuous Learning", d: "Model retrains weekly — gets smarter and more accurate over time." },
    ],
  },
  {
    icon: "📋", title: "Requirements", color: "#92400e",
    items: [{ type: "requirements" }],
  },
  {
    icon: "✅", title: "Benefits", color: "#166534",
    items: [{ type: "benefits" }],
  },
  {
    icon: "⚠️", title: "Challenges & Limitations", color: "#9a3412",
    items: [
      { type: "leftbar", color: "#9a3412", bg: "#fff7ed", border: "#fed7aa", text: "Privacy concerns — collecting behaviour data requires student consent and data-protection compliance (GDPR / IT Act)." },
      { type: "leftbar", color: "#9a3412", bg: "#fff7ed", border: "#fed7aa", text: "False Positives — legitimate students may get flagged for unusual but valid activity (e.g. studying very late at night)." },
      { type: "leftbar", color: "#9a3412", bg: "#fff7ed", border: "#fed7aa", text: "Cold Start Problem — AI needs sufficient historical data before becoming highly accurate." },
      { type: "leftbar", color: "#9a3412", bg: "#fff7ed", border: "#fed7aa", text: "Internet Dependency — cloud system needs reliable connectivity; offline fallback is essential." },
      { type: "leftbar", color: "#9a3412", bg: "#fff7ed", border: "#fed7aa", text: "Infrastructure Cost — large institutions may face significant cloud compute bills." },
    ],
  },
  {
    icon: "🚀", title: "Future Enhancements", color: "#0369a1",
    items: [
      { type: "leftbar", color: "#0369a1", bg: "#e0f2fe", border: "#bae6fd", text: "Biometric Integration — fingerprint and face recognition for stronger identity verification." },
      { type: "leftbar", color: "#0369a1", bg: "#e0f2fe", border: "#bae6fd", text: "Federated Learning — train AI across multiple campuses without sharing raw student data." },
      { type: "leftbar", color: "#0369a1", bg: "#e0f2fe", border: "#bae6fd", text: "Mobile App — real-time push notifications and alerts on students' and admins' phones." },
      { type: "leftbar", color: "#0369a1", bg: "#e0f2fe", border: "#bae6fd", text: "Explainable AI (XAI) — system explains in plain English why it restricted a student's access." },
      { type: "leftbar", color: "#0369a1", bg: "#e0f2fe", border: "#bae6fd", text: "Physical Integration — connect with campus CCTV and door access control for full security." },
    ],
  },
];

function Requirements() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
      {[
        ["🐍 Python Stack", ["Python 3.12", "Flask (REST API)", "NumPy (Math)", "TensorFlow / PyTorch", "Pandas", "Scikit-learn"], "#fef3c7", "#92400e"],
        ["🌐 Frontend",     ["HTML5", "CSS3 + Animations", "JavaScript ES6+", "SVG Charts", "REST / JSON"],                       "#eff6ff", "#1a4a8a"],
        ["☁️ Cloud (AWS)",  ["SageMaker (AI Model)", "AWS IAM (Identity)", "CloudWatch (Logs)", "PostgreSQL RDS", "Docker / ECS"], "#f0fdf4", "#166534"],
        ["🖥 Hardware",     ["Cloud Server", "Network Switches", "Campus WiFi + Logs", "Admin Workstation"],                       "#fdf4ff", "#6d28d9"],
      ].map(([cat, items, bg, c]) => (
        <div key={cat} style={{ background: bg, borderRadius: 7, padding: 12, border: `1px solid ${c}30` }}>
          <div style={{ fontFamily: F, fontSize: 9, color: c, fontWeight: "bold", marginBottom: 8, fontStyle: "italic" }}>{cat}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            {items.map((item) => (
              <span key={item} style={{ fontFamily: F, fontSize: 9, padding: "3px 9px", borderRadius: 4, background: "white", border: `1px solid ${c}30`, color: "#2d2926", fontStyle: "italic" }}>
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Benefits() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
      {[
        ["🔒", "Real-Time Protection", "Threats detected and stopped in seconds — not hours.",                "#fee2e2", "#991b1b"],
        ["🤖", "Fully Automated",      "No security officer needed. AI handles every decision.",              "#eff6ff", "#1a4a8a"],
        ["📈", "Gets Smarter",         "Model improves with data — accuracy increases over time.",            "#f0fdf4", "#166534"],
        ["🌐", "Cloud Scale",          "Handles thousands of students simultaneously.",                       "#e0f2fe", "#0369a1"],
        ["⚡", "Adaptive Access",      "Not just allow/deny — adjusts levels fairly and proportionately.",   "#fef3c7", "#92400e"],
        ["📊", "Full Audit Trail",     "Every event logged. Admins see exactly why decisions were made.",    "#fdf4ff", "#6d28d9"],
        ["🛡️","Stops Breaches",       "Catches stolen credentials and insider threats before damage.",       "#fff7ed", "#9a3412"],
        ["💰", "Cost Effective",       "Cloud-based — no expensive hardware, pay only for usage.",           "#f0fdf4", "#166534"],
      ].map(([e, t, d, bg, c]) => (
        <div key={t} style={{ background: bg, border: `1px solid ${c}25`, borderRadius: 8, padding: 12, boxShadow: "0 1px 4px rgba(0,0,0,.07)" }}>
          <div style={{ fontSize: 20, marginBottom: 5 }}>{e}</div>
          <div style={{ fontFamily: F, fontSize: 10, color: c, fontWeight: "bold", marginBottom: 4 }}>{t}</div>
          <div style={{ fontSize: 11, color: "#6b6460", lineHeight: 1.6, fontFamily: F, fontStyle: "italic" }}>{d}</div>
        </div>
      ))}
    </div>
  );
}

export default function About() {
  return (
    <>
      {/* Hero banner */}
      <div style={{
        ...cardStyle, textAlign: "center", padding: "28px 24px",
        background: "linear-gradient(135deg,#eff6ff 0%,#f8f7f4 50%,#f0fdf4 100%)",
        borderTop: "4px solid #1a4a8a",
      }}>
        <div style={{ fontFamily: F, fontSize: 24, fontWeight: "bold", color: "#1a4a8a", fontStyle: "italic", marginBottom: 8 }}>
          DeepShield NAC
        </div>
        <div style={{ fontSize: 13, color: "#6b6460", maxWidth: 580, margin: "0 auto", lineHeight: 1.8, fontFamily: F, fontStyle: "italic" }}>
          Integrated Deep Learning and Cloud System for Adaptive Network Access Control
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
          {[
            ["Python",              "#fef3c7", "#92400e"],
            ["Deep Learning",       "#eff6ff", "#1a4a8a"],
            ["Cloud (AWS)",         "#f0fdf4", "#166534"],
            ["Zero Trust Security", "#fdf4ff", "#6d28d9"],
          ].map(([t, bg, c]) => (
            <span key={t} style={{ fontFamily: F, fontSize: 10, padding: "5px 14px", borderRadius: 4, background: bg, color: c, fontWeight: "bold", fontStyle: "italic", border: `1px solid ${c}30` }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Sections */}
      {SECTIONS.map(({ icon, title, color, items }) => (
        <div key={title} style={{ ...cardStyle, borderTop: `3px solid ${color}` }}>
          <div style={{ fontFamily: F, fontSize: 13, fontWeight: "bold", color, marginBottom: 14, display: "flex", alignItems: "center", gap: 8, paddingBottom: 10, borderBottom: "1px solid #ddd9d3", fontStyle: "italic" }}>
            <span style={{ fontSize: 18 }}>{icon}</span>{title}
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.8, fontFamily: F }}>
            {items.map((item, idx) => {
              if (item.type === "para")
                return (
                  <p key={idx} style={{ marginBottom: 10, lineHeight: 1.9, color: "#2d2926" }}>
                    {item.text}
                  </p>
                );

              if (item.type === "box")
                return (
                  <div key={idx} style={{ background: item.bg, border: `1px solid ${item.border}`, borderRadius: 6, padding: 12, lineHeight: 1.8, fontSize: 12 }}>
                    <strong style={{ color: item.labelColor }}>{item.label}</strong>{" "}
                    <span style={{ color: "#6b6460", fontStyle: "italic" }}>{item.text}</span>
                  </div>
                );

              if (item.type === "step")
                return (
                  <div key={idx} style={{ display: "flex", gap: 14, padding: "9px 0", borderBottom: "1px solid #ddd9d3" }}>
                    <div style={{ fontFamily: "Georgia,'Times New Roman',serif", fontSize: 20, fontWeight: "bold", color, minWidth: 28, flexShrink: 0, fontStyle: "italic" }}>
                      {item.n}
                    </div>
                    <div>
                      <div style={{ fontFamily: F, fontSize: 10, color, fontWeight: "bold", marginBottom: 3 }}>{item.t}</div>
                      <div style={{ fontSize: 12, color: "#6b6460", lineHeight: 1.7, fontStyle: "italic" }}>{item.d}</div>
                    </div>
                  </div>
                );

              if (item.type === "leftbar")
                return (
                  <div key={idx} style={{ padding: "8px 12px", borderLeft: `3px solid ${item.color}`, marginBottom: 8, fontSize: 12, color: "#2d2926", lineHeight: 1.7, background: item.bg, borderRadius: "0 6px 6px 0", border: `1px solid ${item.border}`, fontStyle: "italic" }}>
                    {item.text}
                  </div>
                );

              if (item.type === "requirements") return <Requirements key={idx} />;
              if (item.type === "benefits")    return <Benefits key={idx} />;
              return null;
            })}
          </div>
        </div>
      ))}
    </>
  );
}
