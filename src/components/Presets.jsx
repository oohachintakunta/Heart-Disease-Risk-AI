
import React from "react";

export const PRESETS = {
  healthy: {
    age: 28, sex: 0, cp: 0, trestbps: 112, chol: 170, fbs: 0, restecg: 0,
    thalach: 175, exang: 0, oldpeak: 0.0, slope: 2, ca: 0, thal: 1,
  },
  moderate: {
    age: 52, sex: 1, cp: 1, trestbps: 140, chol: 240, fbs: 0, restecg: 1,
    thalach: 140, exang: 0, oldpeak: 1.6, slope: 1, ca: 1, thal: 2,
  },
  critical: {
    age: 61, sex: 1, cp: 3, trestbps: 170, chol: 310, fbs: 1, restecg: 2,
    thalach: 105, exang: 1, oldpeak: 3.2, slope: 0, ca: 3, thal: 3,
  },
};

export default function Presets({ onPick }) {
  return (
    <div className="presetRow">
      <button className="preset" type="button" onClick={() => onPick(PRESETS.healthy)}>
        Healthy Adult
      </button>
      <button className="preset" type="button" onClick={() => onPick(PRESETS.moderate)}>
        At-Risk Adult
      </button>
      <button className="preset" type="button" onClick={() => onPick(PRESETS.critical)}>
        Critical Profile
      </button>
    </div>
  );
}
