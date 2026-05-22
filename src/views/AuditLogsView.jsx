import React, { useState } from "react";

const AUDIT_LOGS = [
  { timestamp: "2026-05-22 12:30:14", user: "Marcus C.", action: "Rerouted Route MH-12", component: "Fleet Tracker", severity: "Warning", ip: "192.168.1.104" },
  { timestamp: "2026-05-22 12:28:45", user: "Sarah J.", action: "Approved Dispatch DSP-882", component: "Dispatch Control", severity: "Info", ip: "192.168.1.101" },
  { timestamp: "2026-05-22 12:15:02", user: "System", action: "Auto-dismissed sensor alert Zone B", component: "Warehouse IoT", severity: "Info", ip: "127.0.0.1" },
  { timestamp: "2026-05-22 11:45:10", user: "Ninad", action: "MFA Auth Success", component: "Identity Access", severity: "Info", ip: "103.24.12.8" },
  { timestamp: "2026-05-22 11:32:00", user: "Elena R.", action: "Updated Client SLA threshold", component: "Billing Systems", severity: "Warning", ip: "192.168.2.14" },
  { timestamp: "2026-05-22 10:14:55", user: "Marcus C.", action: "Force-stopped vehicle tracker KA-05", component: "Telemetry API", severity: "Critical", ip: "192.168.1.104" },
  { timestamp: "2026-05-22 09:42:18", user: "David K.", action: "Uploaded custom vehicle inspection report", component: "Compliance Database", severity: "Info", ip: "192.168.1.108" },
  { timestamp: "2026-05-22 09:30:00", user: "System", action: "Daily API key rotation success", component: "Security Hub", severity: "Info", ip: "127.0.0.1" },
];

const SECURITY_FEED = [
  { time: "12:14:55", title: "MFA Verification Passed", desc: "User Marcus C. cleared MFA challenge.", type: "Info" },
  { time: "11:30:00", title: "Session Initialized", desc: "User Ninad logged in from Pune, IN (Chrome/Win).", type: "Info" },
  { time: "09:30:00", title: "API Key Rotated", desc: "System rotated primary API gateway keys.", type: "Info" },
  { time: "08:00:00", title: "MFA Challenge Failed", desc: "User Marcus C. failed MFA code entry from IP 192.168.1.104.", type: "Warning" },
];

export default function AuditLogsView({ isDark, lowBandwidth }) {
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");

  const filteredLogs = AUDIT_LOGS.filter((log) => {
    const matchesSearch =
      log.user.toLowerCase().includes(search.toLowerCase()) ||
      log.action.toLowerCase().includes(search.toLowerCase()) ||
      log.component.toLowerCase().includes(search.toLowerCase()) ||
      log.ip.includes(search);

    const matchesSeverity = severityFilter === "All" || log.severity === severityFilter;

    return matchesSearch && matchesSeverity;
  });

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left Column: Filterable Logs Table */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          <section
            className={`rounded-xl border overflow-hidden flex flex-col ${
              isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"
            }`}
          >
            {/* Header and Controls */}
            <div className={`px-5 py-4 border-b space-y-3 ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <h2 className={`text-sm font-semibold tracking-wide ${isDark ? "text-white/90" : "text-black/90"}`}>
                  System Audit Trail
                </h2>
                <div className={`text-[10px] font-mono ${isDark ? "text-white/40" : "text-black/40"}`}>
                  Showing {filteredLogs.length} of {AUDIT_LOGS.length} records
                </div>
              </div>

              {/* Filtering Controls */}
              <div className="flex flex-col sm:flex-row gap-3">
                {/* Search */}
                <input
                  type="text"
                  placeholder="Filter by user, action, ip..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className={`px-3 py-1.5 rounded border text-xs outline-none flex-1 font-mono transition-colors ${
                    isDark
                      ? "bg-[#0c0d12] border-white/10 text-white placeholder:text-white/20 focus:border-emerald-400/50"
                      : "bg-black/5 border-black/10 text-black placeholder:text-black/40 focus:border-emerald-500/50"
                  }`}
                />

                {/* Severity Tabs */}
                <div className="flex rounded border overflow-hidden font-mono text-[10px] border-white/10">
                  {["All", "Critical", "Warning", "Info"].map((sev) => {
                    const isActive = severityFilter === sev;
                    return (
                      <button
                        key={sev}
                        onClick={() => setSeverityFilter(sev)}
                        className={`px-3 py-1.5 transition-colors ${
                          isActive
                            ? isDark
                              ? "bg-white/10 text-white font-bold"
                              : "bg-black/10 text-black font-bold"
                            : isDark
                            ? "bg-transparent text-white/40 hover:text-white/80"
                            : "bg-transparent text-black/45 hover:text-black/80"
                        }`}
                      >
                        {sev}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Audit Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr
                    className={`text-[10px] uppercase tracking-wider font-semibold ${
                      isDark ? "bg-white/[0.02] text-white/40 border-white/[0.06]" : "bg-black/[0.02] text-black/40 border-black/[0.06]"
                    } border-b`}
                  >
                    <th className="px-5 py-3">Timestamp</th>
                    <th className="px-5 py-3">User</th>
                    <th className="px-5 py-3">Action</th>
                    <th className="px-5 py-3">Component</th>
                    <th className="px-5 py-3">Severity</th>
                    <th className="px-5 py-3">IP Address</th>
                  </tr>
                </thead>
                <tbody className={`text-xs font-mono divide-y ${isDark ? "divide-white/[0.04] text-white/70" : "divide-black/[0.06] text-black/70"}`}>
                  {filteredLogs.length > 0 ? (
                    filteredLogs.map((log, i) => (
                      <tr key={i} className={`transition-colors ${isDark ? "hover:bg-white/[0.02]" : "hover:bg-black/[0.02]"}`}>
                        <td className={`px-5 py-3 whitespace-nowrap ${isDark ? "text-white/40" : "text-black/40"}`}>{log.timestamp}</td>
                        <td className={`px-5 py-3 font-semibold ${isDark ? "text-white/90" : "text-black/90"}`}>{log.user}</td>
                        <td className="px-5 py-3">{log.action}</td>
                        <td className="px-5 py-3">{log.component}</td>
                        <td className="px-5 py-3">
                          <span
                            className={`px-1.5 py-0.5 rounded text-[9px] uppercase border font-bold ${
                              log.severity === "Critical"
                                ? isDark
                                  ? "bg-red-400/10 text-red-400 border-red-400/20"
                                  : "bg-red-50 text-red-600 border-red-200"
                                : log.severity === "Warning"
                                ? isDark
                                  ? "bg-amber-400/10 text-amber-400 border-amber-400/20"
                                  : "bg-amber-50 text-amber-600 border-amber-200"
                                : isDark
                                ? "bg-white/5 text-white/60 border-white/10"
                                : "bg-black/5 text-black/60 border-black/10"
                            }`}
                          >
                            {log.severity}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-[11px] text-white/40">{log.ip}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className={`px-5 py-10 text-center font-mono ${isDark ? "text-white/30" : "text-black/35"}`}>
                        No logs match the current filter criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right Column: Security feed timeline */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <section
            className={`rounded-xl border overflow-hidden p-5 flex flex-col ${
              isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"
            }`}
          >
            <h2 className={`text-xs font-semibold uppercase tracking-widest mb-4 ${isDark ? "text-white/40" : "text-black/40"}`}>
              Security Operations Feed
            </h2>
            
            <div className="relative border-l border-white/10 pl-4 ml-2 space-y-6">
              {SECURITY_FEED.map((item, idx) => (
                <div key={idx} className="relative">
                  {/* Dot */}
                  <div
                    className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border ${
                      item.type === "Warning"
                        ? isDark
                          ? "bg-amber-400 border-[#161920]"
                          : "bg-amber-500 border-white"
                        : isDark
                        ? "bg-emerald-400 border-[#161920]"
                        : "bg-emerald-500 border-white"
                    }`}
                  />
                  {/* Event Details */}
                  <div>
                    <div className="flex justify-between items-baseline mb-1">
                      <span className={`text-xs font-semibold ${isDark ? "text-white/80" : "text-black/80"}`}>
                        {item.title}
                      </span>
                      <span className={`text-[9px] font-mono ${isDark ? "text-white/30" : "text-black/45"}`}>
                        {item.time}
                      </span>
                    </div>
                    <p className={`text-[10px] leading-relaxed ${isDark ? "text-white/50" : "text-black/60"}`}>
                      {item.desc}
                    </p>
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
