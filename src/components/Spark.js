import React from "react";

export default function Spark({ data, color }) {
  if (!data || data.length < 2) return null;
  const W = 120, H = 28;
  const max = Math.max(...data, 1);
  const min = Math.min(...data);

  const pts = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * W;
      const y = H - 2 - ((v - min) / (max - min + 1)) * (H - 4);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: H }}>
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </svg>
  );
}
