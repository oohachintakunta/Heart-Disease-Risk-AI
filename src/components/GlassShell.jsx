
import React, { useMemo, useRef, useState } from "react";

export default function GlassShell({ children }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, s: 1 });

  const style = useMemo(() => {
    return {
      transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.s})`,
      transition: tilt.s === 1 ? "transform 120ms ease" : "transform 40ms ease",
    };
  }, [tilt]);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;  // 0..1
    const py = (e.clientY - r.top) / r.height;  // 0..1
    const ry = (px - 0.5) * 10;                 // tilt Y
    const rx = -(py - 0.5) * 8;                 // tilt X
    setTilt({ rx, ry, s: 1.01 });
  };

  const onLeave = () => setTilt({ rx: 0, ry: 0, s: 1 });

  return (
    <div
      ref={ref}
      className="glass3d"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={style}
    >
      <div className="cardPad">{children}</div>
    </div>
  );
}
