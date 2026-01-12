
import React, { useMemo } from "react";

export default function RiskGauge3D({ probability = 0 }) {
  const pct = Math.round(probability * 100);

  // Map 0..100 => -90deg..+90deg
  const angle = useMemo(() => {
    const a = -90 + (pct / 100) * 180;
    return a;
  }, [pct]);

  return (
    <div className="gauge3d" aria-label="3D risk gauge">
      <div
        className="needle"
        style={{ transform: `translate(-2px, -2px) rotate(${angle}deg)` }}
      />
      <div className="needleDot" />
      <div className="gaugeInner">
        <div style={{ textAlign: "center" }}>
          <div className="gaugeValue">{pct}%</div>
          <div className="gaugeCap">Estimated Risk</div>
        </div>
      </div>
    </div>
  );
}
