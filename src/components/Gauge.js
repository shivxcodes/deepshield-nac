import React from "react";
import { riskColor, riskLabel, FM } from "../data";

export default function Gauge({ score }) {
  const c = riskColor(score);
  const r = 34, cx = 44, cy = 44;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;

  return (
    <svg viewBox="0 0 88 88" width={88} height={88}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#e2e8f0" strokeWidth={9} />
      <circle
        cx={cx} cy={cy} r={r}
        fill="none" stroke={c} strokeWidth={9}
        strokeDasharray={`${dash} ${circ}`}
        strokeDashoffset={circ * 0.25}
        strokeLinecap="round"
        style={{ transition: "all .6s ease" }}
      />
      <text
        x={cx} y={cy + 2}
        textAnchor="middle" dominantBaseline="middle"
        style={{ fontSize: 15, fontWeight: "bold", fill: c, fontFamily: FM }}
      >
        {score}
      </text>
      <text
        x={cx} y={cy + 15}
        textAnchor="middle" dominantBaseline="middle"
        style={{ fontSize: 7, fill: c, fontFamily: FM }}
      >
        {riskLabel(score)}
      </text>
    </svg>
  );
}
