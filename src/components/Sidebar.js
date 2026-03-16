import React from "react";
import { C, F, FM, riskColor, riskLabel, riskBg } from "../data";

export default function Sidebar({ filtered, sel, setSel, search, setSearch }) {
  return (
    <div style={{
      background: C.surface,
      borderRight: `1px solid ${C.border}`,
      padding: 12,
      overflowY: "auto",
    }}>
      {/* Search */}
      <div style={{ fontFamily: F, fontSize: 10, color: C.faint, marginBottom: 5, fontStyle: "italic", fontWeight: "bold", paddingLeft: 2 }}>
        Search Students
      </div>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Name or department…"
        style={{
          background: C.surface2, border: `1px solid ${C.border2}`,
          borderRadius: 5, padding: "6px 10px", color: C.text,
          fontFamily: F, fontSize: 10, width: "100%", marginBottom: 10,
          transition: "all .2s", fontStyle: "italic",
        }}
      />

      {/* Active sessions label */}
      <div style={{ fontFamily: F, fontSize: 10, color: C.faint, marginBottom: 6, fontStyle: "italic", fontWeight: "bold", paddingLeft: 2 }}>
        Active Sessions <span style={{ color: C.primary }}>({filtered.length})</span>
      </div>

      {/* Student list */}
      {filtered.map((s) => {
        const c  = riskColor(s.risk);
        const bg = riskBg(s.risk);
        return (
          <div
            key={s.id}
            className="ucard"
            onClick={() => setSel(s.id)}
            style={{
              padding: "8px 10px", marginBottom: 4, borderRadius: 6,
              cursor: "pointer",
              border: `1px solid ${sel === s.id ? c : C.border}`,
              background: sel === s.id ? bg : C.surface,
              display: "flex", alignItems: "center", gap: 8,
              transition: "all .2s",
              boxShadow: sel === s.id ? `0 0 0 3px ${c}18` : C.shadow,
            }}
          >
            {/* Avatar */}
            <div style={{
              width: 30, height: 30, borderRadius: "50%",
              background: bg, border: `2px solid ${c}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 9, fontWeight: "bold", color: c, flexShrink: 0, fontFamily: FM,
            }}>
              {s.av}
            </div>

            {/* Name + dept */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: "bold", color: C.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontFamily: F }}>
                {s.name}
              </div>
              <div style={{ fontFamily: F, fontSize: 9, color: C.muted, marginTop: 1, fontStyle: "italic" }}>
                {s.dept} · {s.year}
              </div>
            </div>

            {/* Score */}
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{ fontFamily: FM, fontSize: 14, fontWeight: "bold", color: c, lineHeight: 1.2 }}>
                {s.risk}
              </div>
              <div style={{ fontFamily: F, fontSize: 7, padding: "1px 5px", borderRadius: 3, background: bg, color: c, border: `1px solid ${c}40`, fontWeight: "bold" }}>
                {riskLabel(s.risk)}
              </div>
            </div>
          </div>
        );
      })}

      {/* System Status */}
      <div style={{ marginTop: 10, padding: 10, background: C.surface2, borderRadius: 6, border: `1px solid ${C.border}` }}>
        <div style={{ fontFamily: F, fontSize: 9, color: C.faint, marginBottom: 6, fontStyle: "italic", fontWeight: "bold" }}>
          System Status
        </div>
        {[
          ["AI Engine", "Active",    "#166534", "#f0fdf4"],
          ["Cloud Sync", "Synced",   "#1a4a8a", "#eff6ff"],
          ["Model",     "v2.4 LSTM", "#6d28d9", "#fdf4ff"],
          ["Uptime",    "99.97%",    "#0369a1", "#e0f2fe"],
        ].map(([k, v, tc, bg]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 0", borderBottom: `1px solid ${C.border}` }}>
            <span style={{ fontFamily: F, fontSize: 9, color: C.muted, fontStyle: "italic" }}>{k}</span>
            <span style={{ fontFamily: F, fontSize: 9, padding: "1px 6px", borderRadius: 3, background: bg, color: tc, fontWeight: "bold" }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
