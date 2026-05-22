import React from "react";

const SERVICES = [
  { name: "Razorpay", type: "Payment Gateway", status: "Healthy", latency: "340ms", lastSync: "Just now" },
  { name: "SAP ERP", type: "Core Database", status: "Healthy", latency: "1.2s", lastSync: "2m ago" },
  { name: "Twilio", type: "SMS Gateway", status: "Warning", latency: "850ms", lastSync: "Just now" },
  { name: "AWS SQS", type: "Message Queue", status: "Healthy", latency: "45ms", lastSync: "Just now" },
  { name: "Fleet GPS API", type: "Telemetry", status: "Failing", latency: "Timeout", lastSync: "14m ago" },
  { name: "Slack", type: "Alerting", status: "Healthy", latency: "120ms", lastSync: "5m ago" },
];

const WEBHOOKS = [
  { event: "payment.captured", source: "Razorpay", time: "12:30:14", status: 200 },
  { event: "inventory.sync", source: "SAP", time: "12:28:45", status: 200 },
  { event: "location.update", source: "Fleet API", time: "12:25:00", status: 503 },
  { event: "sms.delivered", source: "Twilio", time: "12:22:10", status: 200 },
  { event: "location.update", source: "Fleet API", time: "12:20:00", status: 503 },
];

const TOKENS = [
  { name: "Prod Gateway Auth", prefix: "pk_prod_8x...", expires: "2026-12-31", state: "Active" },
  { name: "Staging Read-Only", prefix: "sk_test_4a...", expires: "2026-06-15", state: "Expiring Soon" },
  { name: "Legacy Webhook Secret", prefix: "whsec_99...", expires: "2025-01-01", state: "Revoked" },
];

export default function IntegrationsView({ isDark, lowBandwidth }) {
  return (
    <div className="space-y-5 animate-fade-in">
      
      {/* Top: Integration Health Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {[
          { label: "Global Sync Rate", value: "99.8%", color: "text-emerald-400" },
          { label: "Webhook Failures", value: "14", color: "text-red-400" },
          { label: "Avg API Latency", value: "245ms", color: "text-sky-400" },
          { label: "Active Connections", value: "24/25", color: "text-white" },
        ].map((kpi, i) => (
          <div key={i} className={`rounded-xl border p-4 flex flex-col justify-center ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
            <div className={`text-[10px] font-semibold uppercase tracking-widest mb-1 ${isDark ? "text-white/40" : "text-black/40"}`}>{kpi.label}</div>
            <div className={`text-xl font-bold font-mono ${kpi.color}`}>{kpi.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left Col: Connected Services Grid */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          <section className={`rounded-xl border overflow-hidden ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
            <div className={`px-5 py-4 border-b flex justify-between items-center ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
              <h2 className={`text-sm font-semibold tracking-wide ${isDark ? "text-white/90" : "text-black/90"}`}>Connected Services</h2>
              <button className={`text-[10px] px-2 py-1 rounded border transition-colors ${isDark ? "border-white/20 hover:bg-white/10 text-white/80" : "border-black/20 hover:bg-black/5 text-black/80"}`}>
                + Add Connection
              </button>
            </div>
            <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              {SERVICES.map((svc, i) => {
                const isFailing = svc.status === "Failing";
                const isWarn = svc.status === "Warning";
                const dotColor = isFailing ? "bg-red-400" : isWarn ? "bg-amber-400" : "bg-emerald-400";
                
                return (
                  <div key={i} className={`p-4 rounded-lg border transition-colors ${isDark ? "border-white/10 bg-[#0c0d12] hover:border-white/20" : "border-black/10 bg-black/5 hover:border-black/20"}`}>
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className={`text-sm font-semibold ${isDark ? "text-white/90" : "text-black/90"}`}>{svc.name}</h3>
                        <div className={`text-[10px] uppercase tracking-wider ${isDark ? "text-white/40" : "text-black/40"}`}>{svc.type}</div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className={`w-2 h-2 rounded-full ${dotColor} ${lowBandwidth ? "" : (isFailing || isWarn ? "animate-pulse" : "")}`}></div>
                        <span className={`text-[10px] font-mono ${isFailing ? "text-red-400" : isWarn ? "text-amber-400" : "text-emerald-400"}`}>{svc.status}</span>
                      </div>
                    </div>
                    <div className="flex justify-between text-[10px] font-mono">
                      <div>
                        <div className={isDark ? "text-white/30" : "text-black/40"}>Latency</div>
                        <div className={isFailing ? "text-red-400" : isDark ? "text-white/70" : "text-black/70"}>{svc.latency}</div>
                      </div>
                      <div className="text-right">
                        <div className={isDark ? "text-white/30" : "text-black/40"}>Last Sync</div>
                        <div className={isDark ? "text-white/70" : "text-black/70"}>{svc.lastSync}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Col: Webhooks & Tokens */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          {/* Webhook Activity */}
          <section className={`rounded-xl border overflow-hidden ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
            <div className={`px-4 py-3 border-b ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
              <h2 className={`text-xs font-semibold uppercase tracking-widest ${isDark ? "text-white/40" : "text-black/40"}`}>Webhook Activity</h2>
            </div>
            <ul className={`divide-y text-[11px] font-mono ${isDark ? "divide-white/[0.04]" : "divide-black/[0.06]"}`}>
              {WEBHOOKS.map((hook, i) => (
                <li key={i} className={`p-3 flex justify-between items-center transition-colors ${isDark ? "hover:bg-white/[0.02]" : "hover:bg-black/[0.02]"}`}>
                  <div>
                    <div className={`font-semibold mb-0.5 ${isDark ? "text-white/80" : "text-black/80"}`}>{hook.event}</div>
                    <div className={`text-[9px] ${isDark ? "text-white/40" : "text-black/50"}`}>{hook.time} • {hook.source}</div>
                  </div>
                  <span className={`px-1.5 py-0.5 rounded border ${hook.status === 200 ? (isDark ? "text-emerald-400 border-emerald-400/20 bg-emerald-400/10" : "text-emerald-600 border-emerald-200 bg-emerald-50") : (isDark ? "text-red-400 border-red-400/20 bg-red-400/10" : "text-red-600 border-red-200 bg-red-50")}`}>
                    {hook.status}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* API Tokens */}
          <section className={`rounded-xl border overflow-hidden ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
            <div className={`px-4 py-3 border-b ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
              <h2 className={`text-xs font-semibold uppercase tracking-widest ${isDark ? "text-white/40" : "text-black/40"}`}>API Tokens</h2>
            </div>
            <ul className={`divide-y ${isDark ? "divide-white/[0.04]" : "divide-black/[0.06]"}`}>
              {TOKENS.map((token, i) => (
                <li key={i} className={`p-4 transition-colors ${isDark ? "hover:bg-white/[0.02]" : "hover:bg-black/[0.02]"}`}>
                  <div className="flex justify-between items-start mb-1.5">
                    <span className={`text-xs font-semibold ${isDark ? "text-white/80" : "text-black/80"}`}>{token.name}</span>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded border uppercase ${
                      token.state === "Active" 
                        ? (isDark ? "bg-emerald-400/10 text-emerald-400 border-emerald-400/20" : "bg-emerald-50 text-emerald-600 border-emerald-200") 
                        : token.state === "Revoked"
                        ? (isDark ? "bg-red-400/10 text-red-400 border-red-400/20" : "bg-red-50 text-red-600 border-red-200")
                        : (isDark ? "bg-amber-400/10 text-amber-400 border-amber-400/20" : "bg-amber-50 text-amber-600 border-amber-200")
                    }`}>
                      {token.state}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className={isDark ? "text-white/60" : "text-black/60"}>{token.prefix}</span>
                    <span className={isDark ? "text-white/30" : "text-black/40"}>Exp: {token.expires}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
