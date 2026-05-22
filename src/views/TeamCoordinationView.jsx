import React, { useState, useEffect } from "react";

const ROSTER = [
  { id: "EMP-01", name: "Sarah Jenkins", team: "Dispatch A", shift: "Morning", status: "Online", task: "Route Planning" },
  { id: "EMP-02", name: "Marcus Chen", team: "Fleet Ops", shift: "Morning", status: "Busy", task: "Incident #892" },
  { id: "EMP-03", name: "Priya Patel", team: "Dispatch B", shift: "Evening", status: "Offline", task: "--" },
  { id: "EMP-04", name: "David Kim", team: "Fleet Ops", shift: "Morning", status: "Online", task: "Vehicle Audit" },
  { id: "EMP-05", name: "Elena Rostova", team: "Support", shift: "Morning", status: "Online", task: "Client Comms" },
];

const COMM_MESSAGES = [
  { user: "Marcus C.", time: "10:42", text: "Team, MH-12 is seeing heavy delays. Rerouting via bypass." },
  { user: "Sarah J.", time: "10:44", text: "Ack. I'll notify the warehouse to hold bay 4." },
  { user: "David K.", time: "11:05", text: "Vehicle KA-05 cleared inspection." },
  { user: "System", time: "11:30", text: "Shift handover initiated." },
];

const ESCALATIONS = [
  { id: "INC-892", lead: "Marcus Chen", type: "Vehicle Breakdown", age: "45m" },
  { id: "INC-895", lead: "Sarah Jenkins", type: "Customs Hold", age: "12m" },
];

export default function TeamCoordinationView({ isDark, lowBandwidth }) {
  const [messages, setMessages] = useState(COMM_MESSAGES);

  // Simulate a live chat feed occasionally
  useEffect(() => {
    if (lowBandwidth) return;
    const id = setInterval(() => {
      setMessages(prev => {
        const next = [...prev];
        const last = next.pop();
        next.unshift(last);
        return next;
      });
    }, 6000);
    return () => clearInterval(id);
  }, [lowBandwidth]);

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left Col: Roster & Escalations */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          {/* Roster Table */}
          <section className={`rounded-xl border overflow-hidden flex flex-col flex-1 ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
            <div className={`px-5 py-4 border-b ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
              <h2 className={`text-sm font-semibold tracking-wide ${isDark ? "text-white/90" : "text-black/90"}`}>Shift Roster</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className={`text-[10px] uppercase tracking-wider font-semibold ${isDark ? "bg-white/[0.02] text-white/40 border-white/[0.06]" : "bg-black/[0.02] text-black/40 border-black/[0.06]"} border-b`}>
                    <th className="px-5 py-3">Employee</th>
                    <th className="px-5 py-3">Team</th>
                    <th className="px-5 py-3">Shift</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Current Task</th>
                  </tr>
                </thead>
                <tbody className={`text-xs divide-y ${isDark ? "divide-white/[0.04] text-white/70" : "divide-black/[0.06] text-black/70"}`}>
                  {ROSTER.map((emp, i) => (
                    <tr key={i} className={`transition-colors ${isDark ? "hover:bg-white/[0.02]" : "hover:bg-black/[0.02]"}`}>
                      <td className={`px-5 py-3 font-medium ${isDark ? "text-white/90" : "text-black/90"}`}>{emp.name}</td>
                      <td className="px-5 py-3">{emp.team}</td>
                      <td className="px-5 py-3">{emp.shift}</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${emp.status === "Online" ? "bg-emerald-400" : emp.status === "Busy" ? "bg-amber-400" : "bg-white/20"}`}></div>
                          <span>{emp.status}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3 font-mono text-[11px]">{emp.task}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Escalations */}
          <section className={`rounded-xl border overflow-hidden ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
            <div className={`px-4 py-3 border-b ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
              <h2 className={`text-xs font-semibold uppercase tracking-widest ${isDark ? "text-white/40" : "text-black/40"}`}>Active Lead Escalations</h2>
            </div>
            <ul className={`divide-y ${isDark ? "divide-white/[0.04]" : "divide-black/[0.06]"}`}>
              {ESCALATIONS.map((esc, i) => (
                <li key={i} className={`p-4 flex justify-between items-center transition-colors ${isDark ? "hover:bg-white/[0.02]" : "hover:bg-black/[0.02]"}`}>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-bold font-mono ${isDark ? "text-white/90" : "text-black/90"}`}>{esc.id}</span>
                      <span className={`text-[9px] px-1 rounded border text-red-400 border-red-400/30 bg-red-400/10`}>{esc.age}</span>
                    </div>
                    <div className={`text-[10px] ${isDark ? "text-white/50" : "text-black/50"}`}>{esc.type}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-[10px] uppercase tracking-wider mb-0.5 ${isDark ? "text-white/30" : "text-black/40"}`}>Assigned To</div>
                    <div className={`text-xs ${isDark ? "text-white/80" : "text-black/80"}`}>{esc.lead}</div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Right Col: Comms & Status Summary */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          {/* Status Summary */}
          <section className={`rounded-xl border p-5 flex flex-col ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
            <h2 className={`text-xs font-semibold uppercase tracking-widest mb-4 ${isDark ? "text-white/40" : "text-black/40"}`}>Shift Summary</h2>
            <div className="flex justify-between items-center mb-4">
              <div className="text-center">
                <div className="text-2xl font-mono font-light text-emerald-400">14</div>
                <div className={`text-[9px] uppercase tracking-wider mt-1 ${isDark ? "text-white/40" : "text-black/40"}`}>Online</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-mono font-light text-amber-400">3</div>
                <div className={`text-[9px] uppercase tracking-wider mt-1 ${isDark ? "text-white/40" : "text-black/40"}`}>Busy</div>
              </div>
              <div className="text-center">
                <div className={`text-2xl font-mono font-light ${isDark ? "text-white/20" : "text-black/20"}`}>8</div>
                <div className={`text-[9px] uppercase tracking-wider mt-1 ${isDark ? "text-white/40" : "text-black/40"}`}>Offline</div>
              </div>
            </div>
            <div className="w-full h-1.5 flex rounded-full overflow-hidden">
              <div className="bg-emerald-400" style={{ width: '56%' }}></div>
              <div className="bg-amber-400" style={{ width: '12%' }}></div>
              <div className={isDark ? "bg-white/10" : "bg-black/10"} style={{ width: '32%' }}></div>
            </div>
          </section>

          {/* Comms Feed */}
          <section className={`rounded-xl border overflow-hidden flex flex-col flex-1 ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
            <div className={`px-4 py-3 border-b flex justify-between items-center ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
              <h2 className={`text-xs font-semibold uppercase tracking-widest ${isDark ? "text-white/40" : "text-black/40"}`}>Internal Comms</h2>
              <div className={`w-2 h-2 rounded-full bg-emerald-400 ${lowBandwidth ? "" : "animate-pulse"}`}></div>
            </div>
            <div className={`flex-1 p-4 overflow-hidden text-[11px] ${isDark ? "bg-[#0c0d12]" : "bg-black/5"}`}>
              <ul className="space-y-4">
                {messages.map((msg, i) => (
                  <li key={i} className="animate-fade-in">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className={`font-semibold ${msg.user === "System" ? "text-sky-400" : isDark ? "text-white/80" : "text-black/80"}`}>{msg.user}</span>
                      <span className={`font-mono text-[9px] ${isDark ? "text-white/30" : "text-black/40"}`}>{msg.time}</span>
                    </div>
                    <div className={`${isDark ? "text-white/60" : "text-black/60"}`}>{msg.text}</div>
                  </li>
                ))}
              </ul>
            </div>
            <div className={`p-3 border-t ${isDark ? "border-white/10 bg-[#161920]" : "border-black/10 bg-white"}`}>
              <input 
                type="text" 
                placeholder="Type message..." 
                className={`w-full bg-transparent text-xs outline-none ${isDark ? "text-white placeholder:text-white/20" : "text-black placeholder:text-black/30"}`} 
                readOnly
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
