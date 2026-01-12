
import React, { useEffect, useMemo, useRef, useState } from "react";
import GlassShell from "./components/GlassShell.jsx";
import HeartForm from "./components/HeartForm.jsx";
import RiskGauge3D from "./components/RiskGauge3D.jsx";
import ImpactBars from "./components/ImpactBars.jsx";
import Presets, { PRESETS } from "./components/Presets.jsx";

const API = "http://localhost:8000";

const DEFAULTS = {
  age: 45, sex: 1, cp: 1, trestbps: 130, chol: 230, fbs: 0, restecg: 0,
  thalach: 150, exang: 0, oldpeak: 1.0, slope: 1, ca: 0, thal: 2
};

function riskText(level) {
  if (level === "High") return "High cardiovascular risk pattern detected. Clinical follow-up recommended in real settings.";
  if (level === "Moderate") return "Moderate elevation in risk. Lifestyle and clinical review may be warranted.";
  return "Risk appears low for this profile given current inputs.";
}

export default function App() {
  const [v, setV] = useState(DEFAULTS);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [apiOk, setApiOk] = useState(null); // null/true/false

  // Cursor glow
  useEffect(() => {
    const onMove = (e) => {
      document.documentElement.style.setProperty("--x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--y", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Backend health check
  useEffect(() => {
    let alive = true;
    const ping = async () => {
      try {
        const r = await fetch(`${API}/`);
        if (!alive) return;
        setApiOk(r.ok);
      } catch {
        if (!alive) return;
        setApiOk(false);
      }
    };
    ping();
    const id = setInterval(ping, 4000);
    return () => { alive = false; clearInterval(id); };
  }, []);

  const toPayload = (x) => {
    // Replace empty strings (if any) with defaults to avoid schema errors
    const p = { ...x };
    for (const k of Object.keys(DEFAULTS)) {
      if (p[k] === "" || p[k] === null || typeof p[k] === "undefined") p[k] = DEFAULTS[k];
    }
    return p;
  };

  const runPredict = async (payload) => {
    setLoading(true);
    try {
      const res = await fetch(`${API}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setResult(data);
    } catch (e) {
      console.error(e);
      setResult(null);
      alert("Backend error. Make sure FastAPI is running on port 8000 (uvicorn app:app --reload).");
    } finally {
      setLoading(false);
    }
  };

  // Real-time debounce: auto-run after you stop typing for 400ms
  const tRef = useRef(null);
  useEffect(() => {
    if (tRef.current) clearTimeout(tRef.current);
    tRef.current = setTimeout(() => {
      // Only auto-run if backend seems up
      if (apiOk === false) return;
      runPredict(toPayload(v));
    }, 400);
    return () => tRef.current && clearTimeout(tRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [v]);

  const onChange = (name, value) => setV((prev) => ({ ...prev, [name]: value }));

  const onPresetPick = (p) => setV(p);

  const riskLevel = result?.risk_level || "—";
  const prob = result?.probability ?? 0;

  const chipClass = useMemo(() => {
    if (riskLevel === "High") return "high";
    if (riskLevel === "Moderate") return "mod";
    if (riskLevel === "Low") return "low";
    return "";
  }, [riskLevel]);

  return (
    <div className="page">
      <div className="cursor-glow" />
      <div className="shell">
        <div className="topbar">
          <div className="brand">
            <div className="brandRow">
              <div className="title">CardioRisk AI</div>
              <div className="tag">Realtime Clinical Demo</div>
            </div>
            <div className="subtitle">
              Real-time heart disease risk estimation using the UCI Cleveland dataset.
              Designed as a next-gen clinical dashboard with 3D glass UI and live feedback.
            </div>
          </div>

          <div className="statusPills">
            <div className={`pill ${apiOk ? "ok" : apiOk === false ? "bad" : ""}`}>
              API: {apiOk === null ? "Checking…" : apiOk ? "Online" : "Offline"}
            </div>
            <div className="pill">Mode: Realtime (debounced)</div>
            <div className="pill">Model: Random Forest</div>
          </div>
        </div>

        <div className="grid">
          {/* LEFT: INPUTS */}
          <GlassShell>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
              <div className="panelTitle">Patient inputs</div>
              <div className="pill">UCI Cleveland · 13 features</div>
            </div>

            <div style={{ height: 12 }} />

            <HeartForm
              values={v}
              onChange={onChange}
              loading={loading}
              onRun={() => runPredict(toPayload(v))}
              onPreset={
                <Presets onPick={onPresetPick} />
              }
            />
          </GlassShell>

          {/* RIGHT: RESULTS */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <GlassShell>
              <div className="panelTop">
                <div className="panelTitle">Risk summary</div>
                <div className="pill">Live inference</div>
              </div>

              <div className="riskBig">{riskLevel}</div>
              <div className="riskNote">{riskText(riskLevel)}</div>

              <div className="chips">
                <span className={`chip ${chipClass}`}>Risk: {riskLevel}</span>
                <span className="chip">Probability: {Math.round(prob * 100)}%</span>
                <span className="chip">Realtime: debounced</span>
              </div>

              <div className="gaugeWrap">
                <RiskGauge3D probability={prob} />
              </div>

              <div className="disclaimer">
                Educational demo only. Not for diagnosis or clinical decision-making.
              </div>
            </GlassShell>

            <GlassShell>
              <div className="panelTop">
                <div className="panelTitle">Instant feature impact</div>
                <div className="pill">Visual explanation</div>
              </div>
              <div style={{ height: 12 }} />
              <ImpactBars v={v} />
              <div className="disclaimer">
                Impact bars are heuristic for UI explainability. We can upgrade this to SHAP later.
              </div>
            </GlassShell>
          </div>
        </div>
      </div>
    </div>
  );
}
