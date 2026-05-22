import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";

const BASE = 47;

function getStatus(val) {
  if (val < 40) return "onTrack";
  if (val < 65) return "warning";
  return "critical";
}

const STATUS_STYLES = {
  onTrack: {
    bar: "bg-emerald-400",
    text: "text-emerald-400",
    glow: "shadow-emerald-400/20",
    bg: "bg-emerald-400/5 border-emerald-400/20",
  },
  warning: {
    bar: "bg-amber-400",
    text: "text-amber-400",
    glow: "shadow-amber-400/20",
    bg: "bg-amber-400/5 border-amber-400/20",
  },
  critical: {
    bar: "bg-red-400",
    text: "text-red-400",
    glow: "shadow-red-400/20",
    bg: "bg-red-400/5 border-red-400/20",
  },
};

// Simulate a realistic ticking counter
function nextValue(current) {
  const delta = Math.floor(Math.random() * 5) - 1; // -1 to +3
  return Math.max(0, Math.min(99, current + delta));
}

// Sparkline data
function makeSparkline(current) {
  const pts = [];
  let v = current;
  for (let i = 0; i < 24; i++) {
    v = Math.max(0, Math.min(99, v + Math.floor(Math.random() * 7) - 2));
    pts.push(v);
  }
  pts[pts.length - 1] = current;
  return pts;
}

export default function LiveCounter({ t }) {
  const { theme } = useApp();
  const isDark = theme === "dark";
  const [value, setValue] = useState(BASE);
  const [prev, setPrev] = useState(BASE);
  const [sparkline, setSparkline] = useState(() => makeSparkline(BASE));
  const [flash, setFlash] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => {
      setValue((v) => {
        const next = nextValue(v);
        setPrev(v);
        setSparkline((s) => [...s.slice(1), next]);
        setFlash(true);
        setLastUpdated(new Date());
        setTimeout(() => setFlash(false), 600);
        return next;
      });
    }, 30000);
    // For demo: also tick every 4s visually
    const demoId = setInterval(() => {
      setValue((v) => {
        const next = nextValue(v);
        setPrev(v);
        setSparkline((s) => [...s.slice(1), next]);
        setFlash(true);
        setLastUpdated(new Date());
        setTimeout(() => setFlash(false), 600);
        return next;
      });
    }, 4000);
    return () => { clearInterval(id); clearInterval(demoId); };
  }, []);

  const status = getStatus(value);
  const s = STATUS_STYLES[status];
  const statusLabel = t[status];
  const diff = value - prev;
  const diffStr = diff > 0 ? `+${diff}` : `${diff}`;

  // Sparkline SVG
  const W = 200, H = 40;
  const max = Math.max(...sparkline, 1);
  const pts = sparkline
    .map((v, i) => `${(i / (sparkline.length - 1)) * W},${H - (v / max) * H}`)
    .join(" ");

  return (
    <div className={`rounded-xl border p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all duration-500 ${s.bg}`}>
      {/* Left: label */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${s.bar} animate-pulse`} />
          <span className={`text-xs uppercase tracking-widest ${isDark ? "text-white/40" : "text-black/40"}`}>{t.liveMetric}</span>
        </div>
        <div className={`text-xs ${isDark ? "text-white/25" : "text-black/30"}`}>{t.liveSubtext}</div>
      </div>

      {/* Center: big number */}
      <div className="flex items-end gap-3">
        <span
          className={`text-6xl font-bold tabular-nums transition-all duration-300 ${s.text} ${flash ? "scale-110" : "scale-100"}`}
          style={{ lineHeight: 1 }}
        >
          {value}
        </span>
        <span
          className={`text-sm font-mono mb-2 transition-all duration-300 ${diff >= 0 ? "text-red-400" : "text-emerald-400"}`}
        >
          {diff !== 0 ? diffStr : "—"}
        </span>
      </div>

      {/* Sparkline */}
      <div className="hidden md:block sparkline-hide">
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <polyline
            points={pts}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className={s.text}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Last point dot */}
          {sparkline.length > 0 && (
            <circle
              cx={W}
              cy={H - (sparkline[sparkline.length - 1] / max) * H}
              r="3"
              className={s.bar}
              fill="currentColor"
            />
          )}
        </svg>
      </div>

      {/* Right: status badge */}
      <div className="flex flex-col items-end gap-1">
        <span className={`text-xs px-2.5 py-1 rounded-full border font-medium tracking-wide ${s.text} ${s.bg} border-current`}>
          {statusLabel}
        </span>
        <span className={`text-[10px] tabular-nums ${isDark ? "text-white/25" : "text-black/30"}`}>
          {lastUpdated.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
        </span>
      </div>
    </div>
  );
}
