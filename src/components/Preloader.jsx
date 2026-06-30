import { useEffect, useState } from "react";

/**
 * Full-screen loading overlay shown on first mount.
 * Calls onDone() once the progress animation completes.
 */
export default function Preloader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let raf;
    const start = performance.now();
    const duration = 1600;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setPct(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setFading(true);
          setTimeout(onDone, 600);
        }, 200);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <div id="preloader" style={{ opacity: fading ? 0 : 1 }}>
      <div className="pl-pct">{pct}%</div>
      <div className="pl-bar">
        <div className="pl-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="pl-mono">loading portfolio…</div>
    </div>
  );
}
