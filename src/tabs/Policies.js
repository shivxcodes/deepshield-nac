import React from "react";
import { C, F, FM, cardStyle, captionStyle } from "../data";

export default function Policies({ policies, setPolicies }) {
  const card = cardStyle;
  const ct   = captionStyle;

  return (
    <>
      {/* Toggle policies */}
      <div style={card}>
        <span style={ct}>Adaptive Security Policies</span>
        {[
          ["mfa",       "Multi-Factor Authentication", "Enforce MFA for high-risk sessions automatically"],
          ["geo",       "Geo-Fencing",                 "Block access from unusual or foreign locations"],
          ["time",      "Time-Based Access",           "Restrict access outside campus hours (9AM–10PM)"],
          ["device",    "Device Trust Score",          "Only allow access from registered devices"],
          ["autoBlock", "Anomaly Auto-Block",          "DL-triggered instant session termination"],
          ["adaptive",  "Adaptive Timeout",            "Shorten sessions as risk score rises"],
        ].map(([key, name, desc]) => (
          <div key={key} style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "11px 0", borderBottom: `1px solid ${C.border}`,
          }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: "bold", color: C.text, fontFamily: F }}>{name}</div>
              <div style={{ fontFamily: F, fontSize: 9, color: C.faint, marginTop: 2, fontStyle: "italic" }}>{desc}</div>
            </div>
            {/* Toggle switch */}
            <div
              className="tog"
              onClick={() => setPolicies((p) => ({ ...p, [key]: !p[key] }))}
              style={{
                width: 42, height: 22, borderRadius: 11,
                background: policies[key] ? "#16a34a" : "#cbd5e1",
                position: "relative", flexShrink: 0, marginLeft: 20,
                boxShadow: policies[key] ? "0 0 0 3px #bbf7d0" : "none",
                transition: "all .25s", cursor: "pointer",
              }}
            >
              <div style={{
                position: "absolute", top: 3,
                left: policies[key] ? 23 : 3,
                width: 16, height: 16, borderRadius: "50%",
                background: "white", transition: "left .25s",
                boxShadow: "0 1px 4px rgba(0,0,0,.2)",
              }} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>

        {/* Risk Thresholds */}
        <div style={card}>
          <span style={ct}>Risk Threshold Configuration</span>
          {[
            ["Safe → Watch",  "Score ≥ 28", "#92400e", "#fef3c7", "#fde68a"],
            ["Watch → Alert", "Score ≥ 60", "#9a3412", "#ffedd5", "#fdba74"],
            ["Alert → Blocked","Score ≥ 82","#991b1b", "#fee2e2", "#fca5a5"],
          ].map(([l, v, c, bg, bdr]) => (
            <div key={l} style={{
              padding: "9px 12px", borderRadius: 6, marginBottom: 6,
              background: bg, border: `1px solid ${bdr}`,
              display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              <span style={{ fontFamily: F, fontSize: 10, color: C.text2, fontWeight: "bold", fontStyle: "italic" }}>{l}</span>
              <span style={{
                fontFamily: FM, fontSize: 11, fontWeight: "bold", color: c,
                background: "white", padding: "2px 10px", borderRadius: 4, border: `1px solid ${bdr}`,
              }}>{v}</span>
            </div>
          ))}
        </div>

        {/* Cloud Infrastructure */}
        <div style={card}>
          <span style={ct}>Cloud Infrastructure</span>
          {[
            ["Provider",   "AWS ap-south-1"],
            ["AI Model",   "SageMaker LSTM v2.4"],
            ["Database",   "PostgreSQL RDS"],
            ["Log Storage","CloudWatch"],
            ["Identity",   "AWS IAM + SSO"],
            ["Container",  "Docker / ECS"],
          ].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${C.border}` }}>
              <span style={{ fontFamily: F, fontSize: 9, color: C.faint, fontStyle: "italic" }}>{k}</span>
              <span style={{ fontFamily: F, fontSize: 10, color: C.text2, fontWeight: "bold" }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
