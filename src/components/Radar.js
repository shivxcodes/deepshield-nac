import React from "react";
import { FM } from "../data";

const LABELS = ["Login", "Files", "Labs", "Ports", "Config", "Velocity"];
const CX = 80, CY = 80, R = 54;

export default function Radar({ scores }) {
  const pts = LABELS.map((_, i) => {
    const angle = (i / LABELS.length) * Math.PI * 2 - Math.PI / 2;
    const val   = scores[i] / 100;
    return {
      x:  CX + Math.cos(angle) * R * val,
      y:  CY + Math.sin(angle) * R * val,
      lx: CX + Math.cos(angle) * (R + 19),
      ly: CY + Math.sin(angle) * (R + 19),
    };
  });

  const grids = [0.25, 0.5, 0.75, 1].map((f) =>
    LABELS.map((_, i) => {
      const angle = (i / LABELS.length) * Math.PI * 2 - Math.PI / 2;
      return `${CX + Math.cos(angle) * R * f},${CY + Math.sin(angle) * R * f}`;
    }).join(" ")
  );

  return (
    <svg viewBox="0 0 160 160" style={{ width: "100%", maxWidth: 190 }}>
      {/* Grid polygons */}
      {grids.map((g, i) => (
        <polygon key={i} points={g} fill="none" stroke="#cbd5e1" strokeWidth={1} />
      ))}
      {/* Axis lines */}
      {LABELS.map((_, i) => {
        const angle = (i / LABELS.length) * Math.PI * 2 - Math.PI / 2;
        return (
          <line key={i}
            x1={CX} y1={CY}
            x2={CX + Math.cos(angle) * R}
            y2={CY + Math.sin(angle) * R}
            stroke="#cbd5e1" strokeWidth={1}
          />
        );
      })}
      {/* Data polygon */}
      <polygon
        points={pts.map((p) => `${p.x},${p.y}`).join(" ")}
        fill="rgba(37,99,235,.1)" stroke="#2563eb" strokeWidth={2}
      />
      {/* Data points */}
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.5} fill="#2563eb" />
      ))}
      {/* Labels */}
      {pts.map((p, i) => (
        <text key={i} x={p.lx} y={p.ly}
          textAnchor="middle" dominantBaseline="middle"
          style={{ fontSize: 7, fill: "#64748b", fontFamily: FM }}
        >
          {LABELS[i]}
        </text>
      ))}
    </svg>
  );
}
