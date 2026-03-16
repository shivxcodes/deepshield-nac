import React from "react";
import Gauge from "../components/Gauge";
import Radar from "../components/Radar";
import Spark from "../components/Spark";
import { C, F, FM, cardStyle, captionStyle, riskColor, riskLabel, riskBg, accessLabel, STUDENTS } from "../data";

export default function Dashboard({ allData, sel, setSel, selS, feed, avgRisk, blockedCnt, safeCnt, processed }) {
  const card = cardStyle;
  const ct   = captionStyle;

  return (
    <>
      {/* ── KPI Cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
        {[
          [avgRisk,      "Average Risk Score",  riskColor(avgRisk), riskBg(avgRisk),  "current level"],
          [blockedCnt,   "Blocked Now",          "#991b1b",          "#fee2e2",         `of ${STUDENTS.length} students`],
          [safeCnt,      "Safe Students",        "#166534",          "#f0fdf4",         "low risk users"],
          [processed,    "Events Processed",     "#1a4a8a",          "#eff6ff",         "processed by AI"],
        ].map(([v, t, c, bg, sub]) => (
          <div key={t} style={{ ...card, borderTop: `3px solid ${c}`, background: C.surface }}>
            <span style={ct}>{t}</span>
            <div style={{ fontFamily: FM, fontSize: 28, fontWeight: "bold", color: c, lineHeight: 1 }}>
              {typeof v === "number" ? v.toLocaleString() : v}
            </div>
            <div style={{ marginTop: 5, fontSize: 10, color: C.muted, fontFamily: F, fontStyle: "italic" }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* ── Profile + Radar ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>

        {/* Selected Student Profile */}
        <div style={card}>
          <span style={ct}>Selected Student Profile</span>
          <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 12 }}>
            <Gauge score={selS?.risk || 0} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: F, fontSize: 14, fontWeight: "bold", color: C.text, marginBottom: 8 }}>
                {selS?.name}
              </div>
              {[
                ["Student ID",    selS?.id],
                ["Department",    `${selS?.dept} · ${selS?.year}`],
                ["Events Logged", selS?.cnt || 0],
                ["Last Action",   selS?.last || "–"],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", borderBottom: `1px solid ${C.border}` }}>
                  <span style={{ fontFamily: F, fontSize: 9, color: C.faint, fontStyle: "italic" }}>{k}</span>
                  <span style={{ fontFamily: F, fontSize: 10, color: C.text2, fontWeight: "bold" }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{
            padding: "9px 13px", borderRadius: 6,
            background: riskBg(selS?.risk || 0),
            border: `1px solid ${riskColor(selS?.risk || 0)}40`,
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            <span style={{ fontFamily: F, fontSize: 10, color: C.muted, fontStyle: "italic" }}>Current Access Level</span>
            <span style={{ fontFamily: FM, fontSize: 13, fontWeight: "bold", color: riskColor(selS?.risk || 0) }}>
              {accessLabel(selS?.risk || 0)}
            </span>
          </div>
        </div>

        {/* Radar */}
        <div style={card}>
          <span style={ct}>Behavioural Radar — {selS?.name?.split(" ")[0]}</span>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "calc(100% - 30px)" }}>
            <Radar scores={selS?.radar || [50, 50, 50, 50, 50, 50]} />
          </div>
        </div>
      </div>

      {/* ── Risk Trends Grid ── */}
      <div style={card}>
        <span style={ct}>Real-Time Risk Trends — All 22 Students</span>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(115px,1fr))", gap: 10 }}>
          {allData.map((s) => {
            const c  = riskColor(s.risk);
            const bg = riskBg(s.risk);
            return (
              <div
                key={s.id}
                onClick={() => setSel(s.id)}
                style={{
                  cursor: "pointer", padding: "8px", borderRadius: 6,
                  border: `1px solid ${sel === s.id ? c : C.border}`,
                  background: sel === s.id ? bg : C.surface2,
                  transition: "all .2s", boxShadow: C.shadow,
                }}
              >
                <div style={{ fontFamily: F, fontSize: 9, color: C.muted, marginBottom: 3, fontStyle: "italic" }}>
                  {s.name.split(" ")[0]}
                </div>
                <Spark data={s.history} color={c} />
                <div style={{ fontFamily: FM, fontSize: 11, fontWeight: "bold", color: c, marginTop: 3 }}>
                  {s.risk}{" "}
                  <span style={{ fontSize: 8, color: C.faint, fontWeight: "normal", fontStyle: "italic" }}>
                    {riskLabel(s.risk)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Live Event Feed ── */}
      <div style={card}>
        <span style={ct}>
          Live Event Feed{" "}
          <span style={{ color: C.faint, fontWeight: "normal" }}>(Last 12 Events)</span>
        </span>
        <div style={{ border: `1px solid ${C.border}`, borderRadius: 6, overflow: "hidden" }}>
          {/* Header */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "52px 130px 1fr 130px 40px 36px",
            background: C.surface3, borderBottom: `1px solid ${C.border}`, padding: "5px 10px",
          }}>
            {["Time", "Action", "Student", "Resource", "Δ", "Risk"].map((h) => (
              <span key={h} style={{ fontFamily: F, fontSize: 9, color: C.faint, fontWeight: "bold", fontStyle: "italic" }}>{h}</span>
            ))}
          </div>

          {/* Rows */}
          {feed.slice(0, 12).map((ev, i) => {
            const c  = ev.delta > 12 ? C.red : ev.delta > 5 ? C.orange : ev.delta > 0 ? C.amber : C.cyan;
            const bg = ev.delta > 12 ? "#fee2e2" : ev.delta > 5 ? "#ffedd5" : ev.delta > 0 ? "#fef3c7" : "#e0f2fe";
            return (
              <div
                key={ev.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: "52px 130px 1fr 130px 40px 36px",
                  padding: "5px 10px",
                  borderBottom: i < 11 ? `1px solid ${C.border}` : "none",
                  background: i % 2 === 0 ? C.surface : C.surface2,
                  animation: "fadeUp .2s ease",
                  alignItems: "center",
                }}
              >
                <span style={{ fontFamily: F, fontSize: 9, color: C.faint, fontStyle: "italic" }}>{ev.ts}</span>
                <span>
                  <span style={{
                    padding: "2px 7px", borderRadius: 3, background: bg, color: c,
                    border: `1px solid ${c}30`, fontSize: 9, fontFamily: F,
                    fontWeight: "bold", whiteSpace: "nowrap",
                  }}>
                    {ev.action}
                  </span>
                </span>
                <span style={{ fontFamily: F, fontSize: 10, color: C.text2 }}>
                  {ev.name}{" "}
                  <span style={{ color: C.faint, fontStyle: "italic" }}>({ev.dept})</span>
                </span>
                <span style={{ fontFamily: F, fontSize: 9, color: C.muted, fontStyle: "italic" }}>→ {ev.res}</span>
                <span style={{ fontFamily: FM, fontSize: 10, color: c, fontWeight: "bold", textAlign: "right" }}>
                  {ev.delta > 0 ? "+" : ""}{ev.delta}
                </span>
                <span style={{ fontFamily: FM, fontSize: 10, color: riskColor(ev.risk), fontWeight: "bold", textAlign: "right" }}>
                  {ev.risk}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
