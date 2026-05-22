import { METRICS_DATA } from "../data";
import { useApp } from "../context/AppContext";

const DELTA_STYLES = {
  up: "text-red-400",
  down: "text-emerald-400",
};

const DELTA_ARROW = {
  up: "↑",
  down: "↓",
  neutral: "",
};

export default function MetricsPanel({ t }) {
  const { theme } = useApp();
  const isDark = theme === "dark";

  return (
    <section className={`rounded-xl border overflow-hidden ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
      {/* Header */}
      <div className={`px-5 py-3 border-b flex items-center justify-between ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
        <div>
          <h2 className={`text-[11px] font-semibold tracking-wide ${isDark ? "text-white/70" : "text-black/70"}`}>{t.metricsTitle}</h2>
          <p className={`text-[10px] mt-0.5 ${isDark ? "text-white/25" : "text-black/30"}`}>{t.metricsSubtitle}</p>
        </div>
      </div>

      {/* Metrics grid */}
      <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-x ${isDark ? "divide-white/[0.04]" : "divide-black/[0.06]"}`}>
        {METRICS_DATA.map((metric) => (
          <div key={metric.key} className="px-4 py-3.5 group">
            <div className={`text-[10px] uppercase tracking-widest mb-1.5 truncate ${isDark ? "text-white/30" : "text-black/35"}`}>
              {t.metrics[metric.key]}
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className={`text-base font-bold tabular-nums ${isDark ? "text-white/85" : "text-black/85"}`}>
                {metric.value}
              </span>
            </div>
            <div className={`flex items-center gap-0.5 mt-1 text-[10px] tabular-nums ${DELTA_STYLES[metric.direction] || (isDark ? "text-white/25" : "text-black/25")}`}>
              <span>{DELTA_ARROW[metric.direction]}</span>
              <span>{metric.delta}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
