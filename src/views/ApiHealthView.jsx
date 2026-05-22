import React, { useState, useEffect } from "react";

const ENDPOINTS = [
  { path: "/gateway/auth", latency: "42ms", rps: 124, status: "Healthy", errorRate: "0.00%", uptime: "100.00%" },
  { path: "/fleet/telemetry", latency: "340ms", rps: 48, status: "Healthy", errorRate: "0.15%", uptime: "99.88%" },
  { path: "/routing/optimize", latency: "850ms", rps: 12, status: "Warning", errorRate: "1.20%", uptime: "99.12%" },
  { path: "/orders/process", latency: "120ms", rps: 85, status: "Healthy", errorRate: "0.02%", uptime: "99.98%" },
  { path: "/notifications/sms", latency: "1.4s", rps: 5, status: "Critical", errorRate: "8.50%", uptime: "94.50%" },
];

const RECENT_ERRORS = [
  { time: "12:35:42", code: 504, path: "/fleet/telemetry", message: "Timeout from agent gateway" },
  { time: "12:30:11", code: 502, path: "/notifications/sms", message: "SMS API rate limit exceeded" },
  { time: "12:15:02", code: 401, path: "/gateway/auth", message: "Invalid JWT signature check" },
  { time: "12:02:44", code: 503, path: "/routing/optimize", message: "Solver engine overloaded" },
];

export default function ApiHealthView({ isDark, lowBandwidth }) {
  const [liveLatency, setLiveLatency] = useState(245);
  const [errorLogs, setErrorLogs] = useState(RECENT_ERRORS);

  // Simulate subtle real-time updates for latency and error logs
  useEffect(() => {
    if (lowBandwidth) return;
    const interval = setInterval(() => {
      // Fluctuate avg latency slightly
      setLiveLatency((prev) => {
        const delta = Math.floor(Math.random() * 15) - 7;
        const next = prev + delta;
        return next < 210 ? 210 : next > 280 ? 280 : next;
      });

      // Occasional error simulation
      if (Math.random() > 0.7) {
        setErrorLogs((prev) => {
          const now = new Date();
          const timeStr = now.toTimeString().split(" ")[0];
          const newErr = {
            time: timeStr,
            code: Math.random() > 0.5 ? 504 : 502,
            path: Math.random() > 0.5 ? "/fleet/telemetry" : "/notifications/sms",
            message: Math.random() > 0.5 ? "Gateway response timeout" : "Connection reset by peer",
          };
          return [newErr, ...prev.slice(0, 5)];
        });
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [lowBandwidth]);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Top: API KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {[
          { label: "API Gateway Uptime", value: "99.94%", color: "text-emerald-400" },
          { label: "Avg Latency", value: `${liveLatency}ms`, color: "text-sky-400" },
          { label: "Peak Latency", value: "1.42s", color: "text-amber-400" },
          { label: "Error Rate (24h)", value: "0.24%", color: "text-emerald-400" },
        ].map((kpi, i) => (
          <div
            key={i}
            className={`rounded-xl border p-4 flex flex-col justify-center transition-all ${
              isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"
            }`}
          >
            <div className={`text-[10px] font-semibold uppercase tracking-widest mb-1 ${isDark ? "text-white/40" : "text-black/40"}`}>
              {kpi.label}
            </div>
            <div className={`text-xl font-bold font-mono ${kpi.color}`}>{kpi.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Col: Endpoint table & Uptime chart */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          {/* Endpoints Table */}
          <section
            className={`rounded-xl border overflow-hidden flex flex-col ${
              isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"
            }`}
          >
            <div className={`px-5 py-4 border-b ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
              <h2 className={`text-sm font-semibold tracking-wide ${isDark ? "text-white/90" : "text-black/90"}`}>
                Microservice Endpoints
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr
                    className={`text-[10px] uppercase tracking-wider font-semibold ${
                      isDark ? "bg-white/[0.02] text-white/40 border-white/[0.06]" : "bg-black/[0.02] text-black/40 border-black/[0.06]"
                    } border-b`}
                  >
                    <th className="px-5 py-3">Endpoint Path</th>
                    <th className="px-5 py-3">Avg Latency</th>
                    <th className="px-5 py-3">Throughput</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Error Rate</th>
                    <th className="px-5 py-3">Uptime</th>
                  </tr>
                </thead>
                <tbody className={`text-xs font-mono divide-y ${isDark ? "divide-white/[0.04] text-white/70" : "divide-black/[0.06] text-black/70"}`}>
                  {ENDPOINTS.map((ep, i) => (
                    <tr key={i} className={`transition-colors ${isDark ? "hover:bg-white/[0.02]" : "hover:bg-black/[0.02]"}`}>
                      <td className={`px-5 py-3 font-semibold ${isDark ? "text-white/90" : "text-black/90"}`}>{ep.path}</td>
                      <td className="px-5 py-3">{ep.latency}</td>
                      <td className="px-5 py-3">{ep.rps} req/s</td>
                      <td className="px-5 py-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] uppercase border ${
                            ep.status === "Critical"
                              ? isDark
                                ? "bg-red-400/10 text-red-400 border-red-400/20"
                                : "bg-red-50 text-red-600 border-red-200"
                              : ep.status === "Warning"
                              ? isDark
                                ? "bg-amber-400/10 text-amber-400 border-amber-400/20"
                                : "bg-amber-50 text-amber-600 border-amber-200"
                              : isDark
                              ? "bg-emerald-400/10 text-emerald-400 border-emerald-400/20"
                              : "bg-emerald-50 text-emerald-600 border-emerald-200"
                          }`}
                        >
                          {ep.status}
                        </span>
                      </td>
                      <td className="px-5 py-3">{ep.errorRate}</td>
                      <td className="px-5 py-3">{ep.uptime}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* API Traffic Trend Chart */}
          <section
            className={`rounded-xl border p-5 ${
              isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"
            }`}
          >
            <div className="mb-4 flex justify-between items-end">
              <div>
                <h2 className={`text-sm font-semibold tracking-wide ${isDark ? "text-white/90" : "text-black/90"}`}>
                  API Throughput (Req/s)
                </h2>
                <p className={`text-xs mt-1 ${isDark ? "text-white/40" : "text-black/40"}`}>
                  Real-time gateway telemetry over 12 hour window.
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-mono">
                <span className={`w-2 h-2 rounded-full bg-sky-400 ${lowBandwidth ? "" : "animate-pulse"}`}></span>
                <span className={isDark ? "text-white/50" : "text-black/50"}>Live Feed</span>
              </div>
            </div>

            {/* Custom SVG Line Chart */}
            <div className="relative w-full h-40">
              <svg className="w-full h-full" viewBox="0 0 500 120" preserveAspectRatio="none">
                {/* Horizontal Gridlines */}
                {[0, 30, 60, 90, 120].map((y, i) => (
                  <line
                    key={i}
                    x1="0"
                    y1={y}
                    x2="500"
                    y2={y}
                    className={isDark ? "stroke-white/[0.05]" : "stroke-black/[0.05]"}
                    strokeWidth="1"
                    strokeDasharray="2 4"
                  />
                ))}
                {/* Fill Area */}
                <path
                  d="M 0 95 L 45 80 L 91 70 L 136 85 L 182 60 L 227 40 L 273 50 L 318 30 L 364 15 L 409 45 L 455 55 L 500 35 L 500 120 L 0 120 Z"
                  className={isDark ? "fill-sky-400/5" : "fill-sky-500/10"}
                />
                {/* Line */}
                <path
                  d="M 0 95 L 45 80 L 91 70 L 136 85 L 182 60 L 227 40 L 273 50 L 318 30 L 364 15 L 409 45 L 455 55 L 500 35"
                  className={isDark ? "stroke-sky-400/80" : "stroke-sky-500/80"}
                  strokeWidth="2"
                  fill="none"
                />
                {/* Highlight dot on peak */}
                {!lowBandwidth && (
                  <circle
                    cx="364"
                    cy="15"
                    r="4"
                    className="fill-sky-400 stroke-white/20 animate-pulse"
                    strokeWidth="2"
                  />
                )}
              </svg>
            </div>
            {/* X-axis time marks */}
            <div className="flex justify-between mt-2 text-[9px] font-mono tracking-wider">
              {["12h ago", "10h ago", "8h ago", "6h ago", "4h ago", "2h ago", "Now"].map((lbl, idx) => (
                <span key={idx} className={isDark ? "text-white/30" : "text-black/40"}>
                  {lbl}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Right Col: Console log feed */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <section
            className={`rounded-xl border overflow-hidden flex flex-col flex-1 min-h-[400px] ${
              isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"
            }`}
          >
            <div className={`px-4 py-3 border-b flex justify-between items-center ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
              <h2 className={`text-xs font-semibold uppercase tracking-widest ${isDark ? "text-white/40" : "text-black/40"}`}>
                Gateway Error Feed
              </h2>
              <span className="text-[9px] px-1.5 py-0.5 rounded border border-red-500/20 text-red-400 bg-red-500/5">
                REALTIME
              </span>
            </div>
            
            {/* Console Log UI */}
            <div className={`flex-1 p-4 font-mono text-[10px] overflow-y-auto space-y-3 ${isDark ? "bg-[#0c0d12]" : "bg-black/5"}`}>
              {errorLogs.map((log, idx) => (
                <div key={idx} className="border-b border-white/5 pb-2 last:border-0 last:pb-0">
                  <div className="flex justify-between items-center mb-1">
                    <span className={isDark ? "text-white/40" : "text-black/40"}>{log.time}</span>
                    <span className="px-1 rounded bg-red-400/10 border border-red-400/20 text-red-400">
                      HTTP {log.code}
                    </span>
                  </div>
                  <div className="font-semibold text-red-400/90 truncate">{log.path}</div>
                  <div className={isDark ? "text-white/60" : "text-black/60"}>{log.message}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
