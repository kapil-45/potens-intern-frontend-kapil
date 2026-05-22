import { useState, useEffect } from "react";
import LiveCounter from "../components/LiveCounter";
import { FLEET_STATUS, LIVE_LOGS } from "../data";

export default function LiveOpsView({ t, isDark }) {
  // Rotate logs slightly to simulate live feed
  const [logs, setLogs] = useState(LIVE_LOGS);

  useEffect(() => {
    const id = setInterval(() => {
      setLogs((prev) => {
        const newLogs = [...prev];
        const last = newLogs.pop();
        newLogs.unshift(last);
        return newLogs;
      });
    }, 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Top: Live Counter */}
      <LiveCounter t={t} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Map & Timeline */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          {/* Operational Map Placeholder */}
          <section className={`rounded-xl border overflow-hidden p-5 flex flex-col min-h-[360px] relative ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
            <h2 className={`text-xs font-semibold uppercase tracking-widest mb-4 ${isDark ? "text-white/40" : "text-black/40"}`}>
              Active Route Map
            </h2>
            <div className="flex-1 relative rounded-lg border border-dashed border-white/10 bg-white/[0.01] overflow-hidden flex items-center justify-center p-6">
              {/* CSS Grid Map Mockup */}
              <div className="w-full h-full relative" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "20px 20px" }}>
                
                {/* Route Line 1 */}
                <svg className="absolute inset-0 w-full h-full" style={{ filter: "drop-shadow(0 0 4px rgba(52,211,153,0.3))" }}>
                  <path d="M 50,50 L 150,120 L 300,100 L 450,200" fill="none" stroke="#34d399" strokeWidth="2" strokeDasharray="4 4" className="opacity-50" />
                </svg>

                {/* Node 1 */}
                <div className="absolute left-[50px] top-[50px] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 z-10 relative">
                    <div className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75"></div>
                  </div>
                  <span className="absolute top-4 text-[9px] font-mono text-emerald-400/70">DEPOT-A</span>
                </div>

                {/* Node 2 */}
                <div className="absolute left-[300px] top-[100px] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-amber-400 z-10 relative">
                    <div className="absolute inset-0 rounded-full bg-amber-400 animate-ping opacity-75"></div>
                  </div>
                  <span className="absolute top-3 text-[9px] font-mono text-amber-400/70">HUB-B</span>
                </div>

                {/* Node 3 (Vehicle) */}
                <div className="absolute left-[200px] top-[110px] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                  <div className="w-4 h-4 rounded bg-white flex items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.5)] z-20">
                    <div className="w-2 h-2 bg-black rounded-sm"></div>
                  </div>
                  <span className="absolute top-5 text-[9px] font-mono font-bold bg-white/10 px-1 rounded">KA-05</span>
                </div>

              </div>
            </div>
          </section>

          {/* Real-time Event Feed */}
          <section className={`rounded-xl border overflow-hidden p-5 flex flex-col flex-1 ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
            <h2 className={`text-xs font-semibold uppercase tracking-widest mb-3 ${isDark ? "text-white/40" : "text-black/40"}`}>
              Live Operational Feed
            </h2>
            <div className={`flex-1 rounded font-mono text-[10px] p-3 overflow-hidden ${isDark ? "bg-[#0c0d12] text-white/60" : "bg-black/5 text-black/70"}`}>
              <ul className="space-y-2">
                {logs.map((log, i) => {
                  const typeColor = log.type === "alert" ? "text-red-400" : log.type === "system" ? "text-sky-400" : "text-emerald-400";
                  return (
                    <li key={i} className="flex gap-3 animate-fade-in">
                      <span className="opacity-50 w-14 shrink-0">{log.time}</span>
                      <span className={`uppercase w-12 shrink-0 ${typeColor}`}>[{log.type}]</span>
                      <span className="truncate">{log.message}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        </div>

        {/* Right Column: Fleet Status */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <section className={`rounded-xl border overflow-hidden flex flex-col flex-1 ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
            <div className={`px-4 py-3 border-b flex justify-between items-center ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
              <h2 className={`text-xs font-semibold uppercase tracking-widest ${isDark ? "text-white/40" : "text-black/40"}`}>
                Active Fleet
              </h2>
              <span className="flex items-center gap-1.5 text-[9px] text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded border border-emerald-400/20">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                LIVE
              </span>
            </div>
            
            <ul className={`divide-y overflow-y-auto ${isDark ? "divide-white/[0.04]" : "divide-black/[0.06]"}`}>
              {FLEET_STATUS.map((fleet) => {
                const isAlert = fleet.status === "delayed";
                const dotColor = isAlert ? "bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.6)]" : fleet.status === "idle" ? "bg-white/20" : "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]";
                return (
                  <li key={fleet.id} className={`p-4 transition-colors ${isDark ? "hover:bg-white/[0.02]" : "hover:bg-black/[0.02]"}`}>
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${dotColor}`}></div>
                        <span className={`text-sm font-bold font-mono ${isDark ? "text-white/90" : "text-black/90"}`}>{fleet.id}</span>
                      </div>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded border ${isAlert ? "text-red-400 border-red-400/30 bg-red-400/10" : isDark ? "text-white/40 border-white/10" : "text-black/50 border-black/10"}`}>
                        {fleet.status.toUpperCase()}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-[10px] mt-3">
                      <div>
                        <div className={`mb-0.5 ${isDark ? "text-white/30" : "text-black/40"}`}>Route</div>
                        <div className={`font-mono ${isDark ? "text-white/70" : "text-black/80"}`}>{fleet.route}</div>
                      </div>
                      <div>
                        <div className={`mb-0.5 ${isDark ? "text-white/30" : "text-black/40"}`}>ETA</div>
                        <div className={`font-mono ${isDark ? "text-white/70" : "text-black/80"} ${isAlert ? "text-red-400" : ""}`}>
                          {fleet.eta} {fleet.delay > 0 && `(+${fleet.delay}m)`}
                        </div>
                      </div>
                      <div className="col-span-2 mt-1">
                        <div className={`mb-0.5 ${isDark ? "text-white/30" : "text-black/40"}`}>Driver</div>
                        <div className={isDark ? "text-white/70" : "text-black/80"}>{fleet.driver}</div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
