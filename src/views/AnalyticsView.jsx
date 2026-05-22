import MetricsPanel from "../components/MetricsPanel";
import { ANALYTICS_INSIGHTS, EXPORT_HISTORY } from "../data";

// Generate mock data for the bar chart
const CHART_DATA = [
  { day: "Mon", vol: 85, sla: 98 },
  { day: "Tue", vol: 65, sla: 96 },
  { day: "Wed", vol: 90, sla: 92 }, // Dip in SLA due to volume spike
  { day: "Thu", vol: 70, sla: 95 },
  { day: "Fri", vol: 75, sla: 97 },
  { day: "Sat", vol: 40, sla: 99 },
  { day: "Sun", vol: 35, sla: 99 },
];

export default function AnalyticsView({ t, isDark, lowBandwidth }) {
  const maxVol = Math.max(...CHART_DATA.map((d) => d.vol));

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Top: KPI Metrics */}
      <MetricsPanel t={t} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Chart & Insights */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          
          {/* Main Chart */}
          <section className={`rounded-xl border p-5 ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
            <div className="mb-6 flex justify-between items-end">
              <div>
                <h2 className={`text-sm font-semibold tracking-wide ${isDark ? "text-white/90" : "text-black/90"}`}>
                  Volume vs SLA Compliance
                </h2>
                <p className={`text-xs mt-1 ${isDark ? "text-white/40" : "text-black/40"}`}>
                  Weekly delivery volume correlated with SLA hits.
                </p>
              </div>
              <div className="flex gap-4 text-[10px] font-mono">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-sm bg-sky-500/20 border border-sky-500/50"></div>
                  <span className={isDark ? "text-white/50" : "text-black/50"}>Volume</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                  <span className={isDark ? "text-white/50" : "text-black/50"}>SLA %</span>
                </div>
              </div>
            </div>

            {/* CSS Grid Bar Chart */}
            <div className={`h-64 flex items-end justify-between gap-2 pt-4 border-b ${isDark ? "border-white/10" : "border-black/10"}`}>
              {CHART_DATA.map((data, i) => {
                const volHeight = (data.vol / maxVol) * 100;
                const slaY = 100 - data.sla; // Invert for Y axis
                
                return (
                  <div key={i} className="relative flex-1 flex flex-col justify-end items-center h-full group">
                    {/* SLA Data Point */}
                    <div 
                      className={`absolute w-2 h-2 bg-emerald-400 rounded-full z-10 shadow-[0_0_8px_rgba(52,211,153,0.8)] transition-all duration-300 ${lowBandwidth ? "" : "group-hover:scale-150"}`}
                      style={{ bottom: `${data.sla}%` }}
                    >
                      <div className={`absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] px-1.5 py-0.5 rounded font-mono ${isDark ? "bg-white/10 text-emerald-400" : "bg-black/80 text-emerald-400"}`}>
                        {data.sla}%
                      </div>
                    </div>

                    {/* Volume Bar */}
                    <div 
                      className="w-full max-w-[40px] bg-sky-500/10 border-t border-sky-500/30 rounded-t transition-all duration-300 group-hover:bg-sky-500/20"
                      style={{ height: `${volHeight}%` }}
                    >
                      <div className={`text-center mt-[-20px] opacity-0 group-hover:opacity-100 transition-opacity text-[9px] font-mono ${isDark ? "text-sky-300" : "text-sky-600"}`}>
                        {data.vol}k
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* X Axis Labels */}
            <div className="flex justify-between mt-3 px-2">
              {CHART_DATA.map((data, i) => (
                <div key={i} className={`text-[10px] uppercase tracking-wider ${isDark ? "text-white/30" : "text-black/40"}`}>
                  {data.day}
                </div>
              ))}
            </div>
          </section>

          {/* AI Insights Cards */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ANALYTICS_INSIGHTS.map((insight, i) => (
              <div key={i} className={`rounded-xl border p-4 ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className={`text-[10px] font-semibold uppercase tracking-widest ${isDark ? "text-white/40" : "text-black/40"}`}>
                    {insight.title}
                  </h3>
                  <span className={insight.trend === "up" ? "text-red-400" : "text-emerald-400"}>
                    {insight.trend === "up" ? "↑" : "↓"}
                  </span>
                </div>
                <div className={`text-xl font-bold mb-2 font-mono ${isDark ? "text-white/90" : "text-black/90"}`}>
                  {insight.value}
                </div>
                <p className={`text-[10px] leading-relaxed ${isDark ? "text-white/50" : "text-black/60"}`}>
                  {insight.detail}
                </p>
              </div>
            ))}
          </section>
        </div>

        {/* Right Column: Export History */}
        <div className="lg:col-span-4">
          <section className={`rounded-xl border overflow-hidden h-full ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
            <div className={`px-5 py-4 border-b flex justify-between items-center ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
              <h2 className={`text-sm font-semibold tracking-wide ${isDark ? "text-white/90" : "text-black/90"}`}>
                Export History
              </h2>
              <button className={`text-[10px] px-2 py-1 rounded border transition-colors ${isDark ? "border-white/10 text-white/60 hover:bg-white/5" : "border-black/10 text-black/60 hover:bg-black/5"}`}>
                View All
              </button>
            </div>
            
            <ul className={`divide-y ${isDark ? "divide-white/[0.04]" : "divide-black/[0.06]"}`}>
              {EXPORT_HISTORY.map((exp, i) => (
                <li key={i} className={`p-4 transition-colors ${isDark ? "hover:bg-white/[0.02]" : "hover:bg-black/[0.02]"}`}>
                  <div className="flex justify-between items-start mb-1.5">
                    <span className={`text-xs font-medium ${isDark ? "text-white/80" : "text-black/80"}`}>{exp.name}</span>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded border uppercase ${
                      exp.status === "completed" 
                        ? (isDark ? "bg-emerald-400/10 text-emerald-400 border-emerald-400/20" : "bg-emerald-50 text-emerald-600 border-emerald-200") 
                        : (isDark ? "bg-red-400/10 text-red-400 border-red-400/20" : "bg-red-50 text-red-600 border-red-200")
                    }`}>
                      {exp.status}
                    </span>
                  </div>
                  <div className={`flex items-center gap-3 text-[10px] ${isDark ? "text-white/40" : "text-black/40"}`}>
                    <span className="font-mono">{exp.date}</span>
                    <span>·</span>
                    <span className="font-mono">{exp.size}</span>
                  </div>
                </li>
              ))}
            </ul>
            
            <div className="p-4 pt-2">
              <button className={`w-full py-2 rounded text-xs font-medium border border-dashed transition-colors ${isDark ? "border-white/20 text-white/60 hover:bg-white/5 hover:text-white/90" : "border-black/20 text-black/60 hover:bg-black/5 hover:text-black/90"}`}>
                + Request New Report
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
