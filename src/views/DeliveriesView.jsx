import React from "react";

const SHIPMENTS = [
  { id: "SHP-1042", route: "MH-12", driver: "Ramesh K.", eta: "14:30", status: "In Transit", slaRisk: "Low" },
  { id: "SHP-1043", route: "GJ-04", driver: "Suresh P.", eta: "16:45", status: "Delayed", slaRisk: "High" },
  { id: "SHP-1044", route: "UP-16", driver: "Amit S.", eta: "18:00", status: "Loading", slaRisk: "Low" },
  { id: "SHP-1045", route: "KA-01", driver: "Vijay M.", eta: "11:15", status: "Delivered", slaRisk: "None" },
  { id: "SHP-1046", route: "MH-14", driver: "Prakash T.", eta: "15:20", status: "In Transit", slaRisk: "Medium" },
  { id: "SHP-1047", route: "DL-01", driver: "Rajesh N.", eta: "19:30", status: "In Transit", slaRisk: "Low" },
  { id: "SHP-1048", route: "TN-09", driver: "Karthik R.", eta: "--:--", status: "Held", slaRisk: "High" },
  { id: "SHP-1049", route: "GJ-01", driver: "Manoj D.", eta: "13:40", status: "In Transit", slaRisk: "Low" },
];

const DISPATCH_QUEUE = [
  { id: "DSP-882", dest: "Mumbai Hub", vehicle: "TATA-407", priority: "P0" },
  { id: "DSP-883", dest: "Pune Depot", vehicle: "EICHER-Pro", priority: "P1" },
  { id: "DSP-884", dest: "Nashik Hub", vehicle: "TATA-407", priority: "P2" },
];

export default function DeliveriesView({ isDark, lowBandwidth }) {
  return (
    <div className="space-y-5 animate-fade-in">
      {/* SLA KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {[
          { label: "On-Time Deliveries", value: "94.2%", color: "text-emerald-400" },
          { label: "Delayed Shipments", value: "12", color: "text-red-400" },
          { label: "Avg Delivery Time", value: "4h 12m", color: "text-sky-400" },
          { label: "Fuel Efficiency", value: "6.8 kmpl", color: "text-emerald-400" },
        ].map((kpi, i) => (
          <div key={i} className={`rounded-xl border p-4 flex flex-col justify-center ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
            <div className={`text-[10px] font-semibold uppercase tracking-widest mb-1 ${isDark ? "text-white/40" : "text-black/40"}`}>{kpi.label}</div>
            <div className={`text-xl font-bold font-mono ${kpi.color}`}>{kpi.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Col: Shipment Table */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          <section className={`rounded-xl border overflow-hidden flex flex-col ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
            <div className={`px-5 py-4 border-b ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
              <h2 className={`text-sm font-semibold tracking-wide ${isDark ? "text-white/90" : "text-black/90"}`}>Active Shipments</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className={`text-[10px] uppercase tracking-wider font-semibold ${isDark ? "bg-white/[0.02] text-white/40 border-white/[0.06]" : "bg-black/[0.02] text-black/40 border-black/[0.06]"} border-b`}>
                    <th className="px-5 py-3">Shipment ID</th>
                    <th className="px-5 py-3">Route</th>
                    <th className="px-5 py-3">Driver</th>
                    <th className="px-5 py-3">ETA</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">SLA Risk</th>
                  </tr>
                </thead>
                <tbody className={`text-xs font-mono divide-y ${isDark ? "divide-white/[0.04] text-white/70" : "divide-black/[0.06] text-black/70"}`}>
                  {SHIPMENTS.map((ship, i) => (
                    <tr key={i} className={`transition-colors ${isDark ? "hover:bg-white/[0.02]" : "hover:bg-black/[0.02]"}`}>
                      <td className={`px-5 py-3 font-semibold ${isDark ? "text-white/90" : "text-black/90"}`}>{ship.id}</td>
                      <td className="px-5 py-3">{ship.route}</td>
                      <td className="px-5 py-3">{ship.driver}</td>
                      <td className="px-5 py-3">{ship.eta}</td>
                      <td className="px-5 py-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] uppercase border ${
                          ship.status === "Delayed" || ship.status === "Held" 
                            ? (isDark ? "bg-red-400/10 text-red-400 border-red-400/20" : "bg-red-50 text-red-600 border-red-200") 
                            : ship.status === "Delivered"
                            ? (isDark ? "bg-emerald-400/10 text-emerald-400 border-emerald-400/20" : "bg-emerald-50 text-emerald-600 border-emerald-200")
                            : (isDark ? "bg-sky-400/10 text-sky-400 border-sky-400/20" : "bg-sky-50 text-sky-600 border-sky-200")
                        }`}>
                          {ship.status}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full ${ship.slaRisk === "High" ? "bg-red-400" : ship.slaRisk === "Medium" ? "bg-amber-400" : "bg-emerald-400"}`}></div>
                          <span>{ship.slaRisk}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right Col: Route Monitoring & Dispatch */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          {/* Dispatch Queue */}
          <section className={`rounded-xl border overflow-hidden ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
            <div className={`px-4 py-3 border-b ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
              <h2 className={`text-xs font-semibold uppercase tracking-widest ${isDark ? "text-white/40" : "text-black/40"}`}>Pending Dispatch</h2>
            </div>
            <ul className={`divide-y ${isDark ? "divide-white/[0.04]" : "divide-black/[0.06]"}`}>
              {DISPATCH_QUEUE.map((item, i) => (
                <li key={i} className={`p-4 flex justify-between items-center transition-colors ${isDark ? "hover:bg-white/[0.02]" : "hover:bg-black/[0.02]"}`}>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-bold font-mono ${isDark ? "text-white/90" : "text-black/90"}`}>{item.id}</span>
                      <span className={`text-[9px] px-1 rounded border ${item.priority === "P0" ? "text-red-400 border-red-400/30 bg-red-400/10" : "text-amber-400 border-amber-400/30 bg-amber-400/10"}`}>{item.priority}</span>
                    </div>
                    <div className={`text-[10px] ${isDark ? "text-white/50" : "text-black/50"}`}>{item.dest} • {item.vehicle}</div>
                  </div>
                  <button className={`text-[10px] px-2 py-1 rounded border transition-colors ${isDark ? "border-emerald-400/30 text-emerald-400 hover:bg-emerald-400/10" : "border-emerald-500/30 text-emerald-600 hover:bg-emerald-50"}`}>
                    Approve
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Route Monitoring */}
          <section className={`rounded-xl border p-4 ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
            <h2 className={`text-xs font-semibold uppercase tracking-widest mb-4 ${isDark ? "text-white/40" : "text-black/40"}`}>Route Monitoring</h2>
            <div className="space-y-4">
              {[
                { label: "Route Health", val: "92%", color: "bg-emerald-400" },
                { label: "Traffic Risk", val: "Moderate", color: "bg-amber-400" },
                { label: "Weather Risk", val: "Low", color: "bg-sky-400" },
              ].map((metric, i) => (
                <div key={i} className="flex justify-between items-center">
                  <span className={`text-[11px] ${isDark ? "text-white/60" : "text-black/60"}`}>{metric.label}</span>
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${metric.color} ${lowBandwidth ? "" : "shadow-[0_0_6px_currentColor]"}`}></div>
                    <span className={`text-xs font-mono font-bold ${isDark ? "text-white/90" : "text-black/90"}`}>{metric.val}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
