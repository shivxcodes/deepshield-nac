import React from "react";
import { C, F, FM, cardStyle, captionStyle } from "../data";

export default function AIModel() {
  const card = cardStyle;
  const ct   = captionStyle;

  return (
    <>
      {/* Top metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
        {[
          ["Model Accuracy",  "97.4%", "#166534", "#f0fdf4", "#bbf7d0"],
          ["False Positives", "1.2%",  "#92400e", "#fef3c7", "#fde68a"],
          ["Average Latency", "48 ms", "#1a4a8a", "#eff6ff", "#bfdbfe"],
        ].map(([t, v, c, bg, border]) => (
          <div key={t} style={{ ...card, background: bg, border: `1px solid ${border}`, borderTop: `3px solid ${c}` }}>
            <span style={{ ...ct, color: c }}>{t}</span>
            <div style={{ fontFamily: FM, fontSize: 28, fontWeight: "bold", color: c, lineHeight: 1 }}>{v}</div>
          </div>
        ))}
      </div>

      {/* Architecture + Feature Importance */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>

        {/* Architecture */}
        <div style={card}>
          <span style={ct}>Neural Network Architecture</span>
          {[
            ["Input Layer",    "Behavior Vectors (6 features)",     "#0369a1"],
            ["LSTM Layer 1",   "256 units — Sequence modeling",      "#1a4a8a"],
            ["LSTM Layer 2",   "128 units — Temporal patterns",      "#1a4a8a"],
            ["Self-Attention", "Pattern weighting mechanism",        "#92400e"],
            ["Dense Layer",    "64 units — Feature fusion",          "#6d28d9"],
            ["Output",         "Risk Score [0–100]",                 "#0369a1"],
          ].map(([k, v, c], i) => (
            <div key={k} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "7px 10px", borderRadius: 4, marginBottom: 3,
              background: i % 2 === 0 ? C.surface2 : C.surface3,
              border: `1px solid ${C.border}`,
            }}>
              <span style={{ fontFamily: F, fontSize: 10, color: c, fontWeight: "bold" }}>{k}</span>
              <span style={{ fontFamily: F, fontSize: 9, color: C.muted, fontStyle: "italic" }}>{v}</span>
            </div>
          ))}
        </div>

        {/* Feature Importance */}
        <div style={card}>
          <span style={ct}>Feature Importance (DL Weights)</span>
          {[
            ["Login Frequency",    89, "#0369a1"],
            ["Off-Hours Access",   82, "#1a4a8a"],
            ["Failed Auths",       76, "#6d28d9"],
            ["Data Volume",        68, "#92400e"],
            ["Resource Diversity", 55, "#9a3412"],
            ["Velocity Anomaly",   47, "#991b1b"],
          ].map(([f, p, c]) => (
            <div key={f} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                <span style={{ fontFamily: F, fontSize: 10, color: C.text2, fontWeight: "bold" }}>{f}</span>
                <span style={{ fontFamily: FM, fontSize: 10, color: c, fontWeight: "bold" }}>{p}%</span>
              </div>
              <div style={{ height: 7, borderRadius: 3, background: C.surface3, overflow: "hidden", border: `1px solid ${C.border}` }}>
                <div style={{ height: "100%", width: `${p}%`, background: c, borderRadius: 3, transition: "width .7s ease" }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Training Metrics */}
      <div style={card}>
        <span style={ct}>Training Metrics</span>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
          {[
            ["Precision", "96.8%", "#0369a1", "#e0f2fe", "#bae6fd"],
            ["Recall",    "97.9%", "#6d28d9", "#fdf4ff", "#ddd6fe"],
            ["F1 Score",  "97.3%", "#92400e", "#fef3c7", "#fde68a"],
            ["AUC-ROC",   "0.994", "#166534", "#f0fdf4", "#bbf7d0"],
          ].map(([k, v, c, bg, bdr]) => (
            <div key={k} style={{
              textAlign: "center", background: bg,
              border: `1px solid ${bdr}`, borderRadius: 8,
              padding: "14px 8px", boxShadow: C.shadow,
            }}>
              <div style={{ fontFamily: F, fontSize: 9, color: c, fontWeight: "bold", fontStyle: "italic", marginBottom: 6 }}>{k}</div>
              <div style={{ fontFamily: FM, fontSize: 20, fontWeight: "bold", color: c }}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Python code snippet */}
      <div style={card}>
        <span style={ct}>Python Backend — DL Engine (Flask + NumPy)</span>
        <pre style={{
          fontFamily: "'Courier New', Courier, monospace",
          fontSize: 10, lineHeight: 1.8, overflowX: "auto",
          background: "#1e293b", color: "#e2e8f0",
          padding: 16, borderRadius: 8, border: `1px solid ${C.border2}`,
        }}>
          <span style={{ color: "#94a3b8" }}># Python (Flask + NumPy) — LSTM Risk Engine</span>{"\n"}
          <span style={{ color: "#7dd3fc" }}>class </span>
          <span style={{ color: "#c084fc" }}>DeepLearningRiskEngine</span>:{"\n"}
{"    "}<span style={{ color: "#7dd3fc" }}>def </span>
          <span style={{ color: "#fde68a" }}>__init__</span>(self):{"\n"}
{"        "}<span style={{ color: "#94a3b8" }}># Simulated LSTM weight matrices</span>{"\n"}
{"        "}self.W1 = np.random.randn(<span style={{ color: "#fb923c" }}>6, 64</span>) * <span style={{ color: "#fb923c" }}>0.1</span>{"\n"}
{"        "}self.W2 = np.random.randn(<span style={{ color: "#fb923c" }}>64, 32</span>) * <span style={{ color: "#fb923c" }}>0.1</span>{"\n"}
{"\n"}
{"    "}<span style={{ color: "#7dd3fc" }}>def </span>
          <span style={{ color: "#fde68a" }}>compute_risk</span>(self, features):{"\n"}
{"        "}h1 = self.relu(np.dot(features, self.W1)){"\n"}
{"        "}h2 = self.relu(np.dot(h1, self.W2)){"\n"}
{"        "}<span style={{ color: "#7dd3fc" }}>return </span>int(self.sigmoid(h2) * <span style={{ color: "#fb923c" }}>100</span>){"\n"}
{"\n"}
          <span style={{ color: "#94a3b8" }}># Flask REST API</span>{"\n"}
          <span style={{ color: "#c084fc" }}>@app</span>.route(<span style={{ color: "#86efac" }}>"/api/students"</span>){"\n"}
          <span style={{ color: "#7dd3fc" }}>def </span>
          <span style={{ color: "#fde68a" }}>get_students</span>():{"\n"}
{"    "}<span style={{ color: "#7dd3fc" }}>return </span>jsonify(all_students_with_risk)
        </pre>
      </div>
    </>
  );
}
