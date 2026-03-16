import React from "react";
import Spark from "../components/Spark";
import { C, F, FM, cardStyle, captionStyle, riskColor, riskLabel, riskBg, accessLabel } from "../data";

export default function Students({ allData, setSel, setTab }) {
  const card = cardStyle;
  const ct   = captionStyle;

  return (
    <>
      {/* Legend */}
      <div style={{ ...card, padding: "10px 14px" }}>
        <div style={{ display: "flex", gap: 20, fontFamily: F, fontSize: 10, flexWrap: "wrap", fontStyle: "italic" }}>
          {[
            ["#0369a1", "#e0f2fe", "Safe (0–27)"],
            ["#b45309", "#fef3c7", "Watch (28–59)"],
            ["#c2410c", "#ffedd5", "Alert (60–81)"],
            ["#b91c1c", "#fee2e2", "Blocked (82–100)"],
          ].map(([c, bg, l]) => (
            <span key={l} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: 3, background: bg, border: `1.5px solid ${c}`, display: "inline-block" }} />
              <span style={{ color: C.muted, fontWeight: "bold" }}>{l}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Student Cards Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(215px,1fr))", gap: 12 }}>
        {allData.map((s) => {
          const c  = riskColor(s.risk);
          const bg = riskBg(s.risk);
          return (
            <div
              key={s.id}
              className="scard"
              onClick={() => { setSel(s.id); setTab("dashboard"); }}
              style={{ ...card, cursor: "pointer", borderTop: `3px solid ${c}` }}
            >
              {/* Header row */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: "50%",
                    background: bg, border: `2px solid ${c}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 9, fontWeight: "bold", color: c, fontFamily: FM,
                  }}>
                    {s.av}
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: "bold", color: C.text, fontFamily: F }}>{s.name}</div>
                    <div style={{ fontFamily: F, fontSize: 9, color: C.muted, marginTop: 1, fontStyle: "italic" }}>
                      {s.dept} · Year {s.year}
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: FM, fontSize: 18, fontWeight: "bold", color: c, lineHeight: 1 }}>{s.risk}</div>
                  <div style={{ fontFamily: F, fontSize: 7, padding: "2px 5px", borderRadius: 3, background: bg, color: c, border: `1px solid ${c}40`, fontWeight: "bold" }}>
                    {riskLabel(s.risk)}
                  </div>
                </div>
              </div>

              {/* Access level badge */}
              <div style={{
                background: bg, border: `1px solid ${c}30`,
                borderRadius: 5, padding: "4px 10px",
                display: "flex", justifyContent: "space-between", marginBottom: 8,
              }}>
                <span style={{ fontFamily: F, fontSize: 9, color: C.muted, fontStyle: "italic" }}>Access Level</span>
                <span style={{ fontFamily: F, fontSize: 10, fontWeight: "bold", color: c }}>{accessLabel(s.risk)}</span>
              </div>

              {/* Spark line */}
              <Spark data={s.history} color={c} />

              {/* Feature tags */}
              <div style={{ display: "flex", gap: 3, flexWrap: "wrap", marginTop: 7 }}>
                {["Login", "Files", "Labs", "Ports", "Cfg", "Vel"].map((lbl, i) => (
                  <span key={lbl} style={{
                    fontFamily: F, fontSize: 7, padding: "2px 5px",
                    background: C.surface3, border: `1px solid ${C.border2}`,
                    borderRadius: 3, color: C.muted, fontStyle: "italic",
                  }}>
                    {lbl}:
                    <span style={{ color: riskColor(s.radar ? s.radar[i] : 50), fontWeight: "bold", fontStyle: "normal" }}>
                      {s.radar ? Math.round(s.radar[i]) : 50}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
