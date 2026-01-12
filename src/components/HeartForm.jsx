
import React from "react";

const FIELD_META = {
  age: { label: "Age", hint: "years", type: "number", min: 18, max: 100, step: 1 },
  sex: { label: "Sex", hint: "0=female, 1=male", type: "select", options: [
    { v: 0, t: "Female (0)" }, { v: 1, t: "Male (1)" }
  ]},
  cp: { label: "Chest Pain (cp)", hint: "0..3", type: "select", options: [
    { v: 0, t: "Typical (0)" }, { v: 1, t: "Atypical (1)" }, { v: 2, t: "Non-anginal (2)" }, { v: 3, t: "Asymptomatic (3)" }
  ]},
  trestbps: { label: "Resting BP", hint: "mm Hg", type: "number", min: 80, max: 200, step: 1 },
  chol: { label: "Cholesterol", hint: "mg/dL", type: "number", min: 100, max: 600, step: 1 },
  fbs: { label: "Fasting Sugar (fbs)", hint: ">120mg/dL", type: "select", options: [
    { v: 0, t: "No (0)" }, { v: 1, t: "Yes (1)" }
  ]},
  restecg: { label: "Rest ECG", hint: "0..2", type: "select", options: [
    { v: 0, t: "Normal (0)" }, { v: 1, t: "ST-T abnormal (1)" }, { v: 2, t: "LVH (2)" }
  ]},
  thalach: { label: "Max HR", hint: "bpm", type: "number", min: 60, max: 220, step: 1 },
  exang: { label: "Exercise Angina", hint: "0/1", type: "select", options: [
    { v: 0, t: "No (0)" }, { v: 1, t: "Yes (1)" }
  ]},
  oldpeak: { label: "Oldpeak", hint: "ST depression", type: "number", min: 0, max: 10, step: 0.1 },
  slope: { label: "ST Slope", hint: "0..2", type: "select", options: [
    { v: 0, t: "Down (0)" }, { v: 1, t: "Flat (1)" }, { v: 2, t: "Up (2)" }
  ]},
  ca: { label: "Vessels (ca)", hint: "0..4", type: "number", min: 0, max: 4, step: 1 },
  thal: { label: "Thal", hint: "0..3", type: "select", options: [
    { v: 0, t: "Unknown (0)" }, { v: 1, t: "Normal (1)" }, { v: 2, t: "Fixed (2)" }, { v: 3, t: "Reversible (3)" }
  ]}
};

export default function HeartForm({ values, onChange, loading, onRun, onPreset }) {
  const handle = (name, value) => onChange(name, value);

  return (
    <div>
      {/* Presets */}
      {onPreset}

      <div style={{ height: 10 }} />

      <div className="formGrid">
        {Object.keys(FIELD_META).map((k) => {
          const m = FIELD_META[k];
          return (
            <div className="field" key={k}>
              <div className="labelRow">
                <span className="label">{m.label}</span>
                <span className="hint">{m.hint}</span>
              </div>

              {m.type === "select" ? (
                <select
                  className="input"
                  value={values[k]}
                  onChange={(e) => handle(k, Number(e.target.value))}
                >
                  {m.options.map((o) => (
                    <option key={o.v} value={o.v}>{o.t}</option>
                  ))}
                </select>
              ) : (
                <input
                  className="input"
                  type="number"
                  value={values[k]}
                  min={m.min}
                  max={m.max}
                  step={m.step}
                  onChange={(e) => handle(k, e.target.value === "" ? "" : Number(e.target.value))}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="rowActions">
        <div className="pill" title="Real-time mode runs automatically after you stop typing for ~400ms">
          Real-time mode: ON (debounced)
        </div>

        <button className="btn" type="button" disabled={loading} onClick={onRun}>
          {loading ? "Analyzing…" : "Run Risk Engine"}
        </button>
      </div>
    </div>
  );
}
