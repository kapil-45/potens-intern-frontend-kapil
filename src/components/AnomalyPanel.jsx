import { useState } from "react";
import { ANOMALIES, SEVERITY_STYLES, STATUS_STYLES } from "../data";
import { useApp } from "../context/AppContext";
import EmptyState from "./EmptyState";

export default function AnomalyPanel({ t }) {
  const [states, setStates] = useState({}); // id -> 'dismissed' | 'investigated'
  const { theme } = useApp();
  const isDark = theme === "dark";

  const act = (id, action) => {
    setStates((prev) => ({ ...prev, [id]: action }));
  };

  const visible = ANOMALIES.filter((a) => states[a.id] !== "dismissed");

  return (
    <section className={`rounded-xl border overflow-hidden ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
      {/* Header */}
      <div className={`px-5 py-4 border-b flex items-center justify-between ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
        <div>
          <h2 className={`text-sm font-semibold tracking-wide ${isDark ? "text-white" : "text-black/90"}`}>{t.anomalyTitle}</h2>
          <p className={`text-xs mt-0.5 ${isDark ? "text-white/35" : "text-black/40"}`}>{t.anomalySubtitle}</p>
        </div>
        <div className="flex items-center gap-1.5">
          {["high", "medium", "low"].map((sev) => {
            const count = visible.filter((a) => a.severity === sev && states[a.id] !== "dismissed").length;
            if (!count) return null;
            return (
              <span
                key={sev}
                className={`text-[10px] font-bold px-1.5 py-0.5 rounded border tabular-nums ${SEVERITY_STYLES[sev].badge}`}
              >
                {count}
              </span>
            );
          })}
        </div>
      </div>

      {/* Items */}
      <ul className={`divide-y ${isDark ? "divide-white/[0.04]" : "divide-black/[0.06]"}`} role="list">
        {visible.length === 0 && (
          <li>
            <EmptyState icon="alert" message={t.noAnomalies} />
          </li>
        )}
        {visible.map((item) => {
          const s = SEVERITY_STYLES[item.severity];
          const isInvestigated = states[item.id] === "investigated";
          const statusStyle = STATUS_STYLES[item.status];

          return (
            <li
              key={item.id}
              className={`px-5 py-4 transition-all duration-200 ${
                isInvestigated ? "opacity-40" : isDark ? "hover:bg-white/[0.02]" : "hover:bg-black/[0.015]"
              }`}
            >
              {/* Severity bar */}
              <div className="flex items-start gap-3">
                <div className="flex flex-col items-center gap-1 pt-1">
                  <div className={`w-1.5 h-1.5 rounded-full ${s.dot} ${!isInvestigated ? "animate-pulse" : ""}`} />
                  <div className={`w-px flex-1 min-h-[40px] ${s.bar} opacity-20`} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border tracking-wider ${s.badge}`}>
                      {t.severity[item.severity]}
                    </span>
                    {/* Status pill */}
                    <span className={`text-[9px] px-1.5 py-0.5 rounded border ${statusStyle?.class || ""}`}>
                      {t.status?.[item.status] || statusStyle?.label || item.status}
                    </span>
                    <span className={`text-[10px] ${isDark ? "text-white/25" : "text-black/30"}`}>{t.flaggedAt} {item.flaggedAt}</span>
                  </div>

                  <p className={`text-sm font-medium leading-snug mb-1 ${isDark ? "text-white/85" : "text-black/80"}`}>{item.title}</p>
                  <p className={`text-xs leading-relaxed mb-2 ${isDark ? "text-white/40" : "text-black/45"}`}>{item.detail}</p>

                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] ${isDark ? "text-white/20" : "text-black/25"}`}>{item.source}</span>

                    {!isInvestigated ? (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => act(item.id, "dismissed")}
                          className={`text-[10px] transition-colors ${isDark ? "text-white/25 hover:text-white/60" : "text-black/25 hover:text-black/60"}`}
                        >
                          {t.dismiss}
                        </button>
                        <button
                          type="button"
                          onClick={() => act(item.id, "investigated")}
                          className="text-[10px] px-2 py-1 rounded bg-sky-400/10 border border-sky-400/20 text-sky-400 hover:bg-sky-400/20 transition-all"
                        >
                          {t.investigate}
                        </button>
                      </div>
                    ) : (
                      <span className={`text-[10px] italic ${isDark ? "text-white/30" : "text-black/30"}`}>{t.investigated}</span>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
