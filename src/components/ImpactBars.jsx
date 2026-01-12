
import React, { useMemo } from "react";

function clamp01(x) { return Math.max(0, Math.min(1, x)); }

export default function ImpactBars({ v }) {
  const bars = useMemo(() => {
    // Heuristic “impact” scoring (0..1) for visual explanation
    const bp = clamp01((v.trestbps - 110) / 70);
    const chol = clamp01((v.chol - 180) / 180);
    const age = clamp01((v.age - 30) / 45);
    const chestPain = clamp01(v.cp / 3);
    const exang = clamp01(v.exang);
    const oldpeak = clamp01(v.oldpeak / 4);

    return [
      { k: "Chest pain", w: chestPain },
      { k: "Oldpeak", w: oldpeak },
      { k: "Resting BP", w: bp },
      { k: "Cholesterol", w: chol },
      { k: "Age", w: age },
      { k: "Exercise angina", w: exang },
    ].sort((a,b) => b.w - a.w);
  }, [v]);

  return (
    <div className="bars">
      {bars.map((b) => (
        <div key={b.k}>
          <div className="barRow">
            <span>{b.k}</span>
            <span style={{ color: "rgba(229,231,235,0.55)" }}>
              {Math.round(b.w * 100)}%
            </span>
          </div>
          <div className="track">
            <div className="fill" style={{ "--w": `${Math.round(b.w * 100)}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
