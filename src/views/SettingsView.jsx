import React, { useState } from "react";

export default function SettingsView({ isDark, lowBandwidth }) {
  const [activeTab, setActiveTab] = useState("general");
  const [showToast, setShowToast] = useState(false);

  // Settings State
  const [refreshInterval, setRefreshInterval] = useState("30s");
  const [language, setLanguage] = useState("en");
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [soundAlerts, setSoundAlerts] = useState(true);
  const [ipLockout, setIpLockout] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState("15m");
  const [developerMode, setDeveloperMode] = useState(false);

  const handleSave = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  const handleReset = () => {
    setRefreshInterval("30s");
    setLanguage("en");
    setEmailAlerts(true);
    setSmsAlerts(false);
    setSoundAlerts(true);
    setIpLockout(true);
    setSessionTimeout("15m");
    setDeveloperMode(false);
    handleSave();
  };

  const tabs = [
    { id: "general", label: "General Options" },
    { id: "notifications", label: "Notifications" },
    { id: "security", label: "Access & Security" },
    { id: "system", label: "System Perf" },
  ];

  return (
    <div className="space-y-5 animate-fade-in relative">
      {/* Toast Notification */}
      {showToast && (
        <div
          className={`fixed bottom-14 right-4 z-50 px-4 py-2.5 rounded border text-xs font-mono tracking-wide shadow-xl flex items-center gap-2 ${
            isDark
              ? "bg-[#161920] border-emerald-500/30 text-emerald-400"
              : "bg-emerald-50 border-emerald-200 text-emerald-700"
          }`}
        >
          <span>✓</span> Configuration saved successfully.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left Side: Settings Navigation Tabs */}
        <div className="lg:col-span-3">
          <section
            className={`rounded-xl border p-3 flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible ${
              isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"
            }`}
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left px-3 py-2 rounded text-xs font-mono transition-colors whitespace-nowrap ${
                    isActive
                      ? isDark
                        ? "bg-white/[0.06] text-white font-semibold border-l-2 border-emerald-400"
                        : "bg-black/[0.06] text-black font-semibold border-l-2 border-emerald-500"
                      : isDark
                      ? "text-white/40 hover:text-white/80 hover:bg-white/[0.02]"
                      : "text-black/50 hover:text-black/80 hover:bg-black/5"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </section>
        </div>

        {/* Right Side: Tab Panel Content */}
        <div className="lg:col-span-9 flex flex-col gap-5">
          <section
            className={`rounded-xl border p-5 flex-1 ${
              isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"
            }`}
          >
            {/* General Tab */}
            {activeTab === "general" && (
              <div className="space-y-6">
                <div>
                  <h3 className={`text-sm font-semibold mb-1 ${isDark ? "text-white/90" : "text-black/90"}`}>General Settings</h3>
                  <p className={`text-xs ${isDark ? "text-white/40" : "text-black/40"}`}>Configure default timezone, language, and refresh thresholds.</p>
                </div>
                
                <div className="space-y-4">
                  {/* Timezone (Read-Only) */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-4">
                    <div>
                      <div className={`text-xs font-semibold ${isDark ? "text-white/80" : "text-black/80"}`}>System Timezone</div>
                      <div className={`text-[10px] ${isDark ? "text-white/30" : "text-black/45"}`}>Determines audit log timestamps.</div>
                    </div>
                    <span className={`text-xs font-mono px-2.5 py-1 rounded bg-[#0c0d12]/40 border ${isDark ? "border-white/10 text-white/60" : "border-black/10 text-black/60"}`}>
                      Asia/Kolkata (IST)
                    </span>
                  </div>

                  {/* Refresh Rate */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-4">
                    <div>
                      <div className={`text-xs font-semibold ${isDark ? "text-white/80" : "text-black/80"}`}>Default Refresh Interval</div>
                      <div className={`text-[10px] ${isDark ? "text-white/30" : "text-black/45"}`}>Adjust latency for real-time telemetry checks.</div>
                    </div>
                    <select
                      value={refreshInterval}
                      onChange={(e) => setRefreshInterval(e.target.value)}
                      className={`text-xs font-mono px-2 py-1.5 rounded outline-none border transition-colors ${
                        isDark ? "bg-[#0c0d12] border-white/10 text-white focus:border-emerald-400/50" : "bg-black/5 border-black/10 text-black focus:border-emerald-500/50"
                      }`}
                    >
                      <option value="10s">10 seconds</option>
                      <option value="30s">30 seconds (Default)</option>
                      <option value="60s">60 seconds</option>
                    </select>
                  </div>

                  {/* Language */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
                    <div>
                      <div className={`text-xs font-semibold ${isDark ? "text-white/80" : "text-black/80"}`}>Primary Display Language</div>
                      <div className={`text-[10px] ${isDark ? "text-white/30" : "text-black/45"}`}>Toggle language fallback dictionary.</div>
                    </div>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className={`text-xs font-mono px-2 py-1.5 rounded outline-none border transition-colors ${
                        isDark ? "bg-[#0c0d12] border-white/10 text-white focus:border-emerald-400/50" : "bg-black/5 border-black/10 text-black focus:border-emerald-500/50"
                      }`}
                    >
                      <option value="en">English</option>
                      <option value="mr">मराठी (Marathi)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === "notifications" && (
              <div className="space-y-6">
                <div>
                  <h3 className={`text-sm font-semibold mb-1 ${isDark ? "text-white/90" : "text-black/90"}`}>Operational Notifications</h3>
                  <p className={`text-xs ${isDark ? "text-white/40" : "text-black/40"}`}>Toggle SMS, email, and sound alerts for P0 dispatch incidents.</p>
                </div>

                <div className="space-y-4">
                  {/* Email Toggle */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <div>
                      <div className={`text-xs font-semibold ${isDark ? "text-white/80" : "text-black/80"}`}>Email Alerts (P0 Severity)</div>
                      <div className={`text-[10px] ${isDark ? "text-white/30" : "text-black/45"}`}>Send automated logs to dispatch operations leads.</div>
                    </div>
                    <button
                      onClick={() => setEmailAlerts(!emailAlerts)}
                      className={`w-10 h-5 rounded-full transition-colors flex items-center ${
                        emailAlerts ? "bg-emerald-400" : isDark ? "bg-white/10" : "bg-black/10"
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full bg-white shadow transition-all transform ${
                          emailAlerts ? "translate-x-5" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>

                  {/* SMS Toggle */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <div>
                      <div className={`text-xs font-semibold ${isDark ? "text-white/80" : "text-black/80"}`}>SMS Emergency Broadcasts</div>
                      <div className={`text-[10px] ${isDark ? "text-white/30" : "text-black/45"}`}>Direct SMS alerts to driver supervisors.</div>
                    </div>
                    <button
                      onClick={() => setSmsAlerts(!smsAlerts)}
                      className={`w-10 h-5 rounded-full transition-colors flex items-center ${
                        smsAlerts ? "bg-emerald-400" : isDark ? "bg-white/10" : "bg-black/10"
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full bg-white shadow transition-all transform ${
                          smsAlerts ? "translate-x-5" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>

                  {/* Sound Toggle */}
                  <div className="flex items-center justify-between pb-2">
                    <div>
                      <div className={`text-xs font-semibold ${isDark ? "text-white/80" : "text-black/80"}`}>Dashboard Audio Alarm</div>
                      <div className={`text-[10px] ${isDark ? "text-white/30" : "text-black/45"}`}>Play terminal buzzer audio on high-priority anomalies.</div>
                    </div>
                    <button
                      onClick={() => setSoundAlerts(!soundAlerts)}
                      className={`w-10 h-5 rounded-full transition-colors flex items-center ${
                        soundAlerts ? "bg-emerald-400" : isDark ? "bg-white/10" : "bg-black/10"
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full bg-white shadow transition-all transform ${
                          soundAlerts ? "translate-x-5" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === "security" && (
              <div className="space-y-6">
                <div>
                  <h3 className={`text-sm font-semibold mb-1 ${isDark ? "text-white/90" : "text-black/90"}`}>Access Controls & Security</h3>
                  <p className={`text-xs ${isDark ? "text-white/40" : "text-black/40"}`}>Modify session lengths, tokens, and office IP limitations.</p>
                </div>

                <div className="space-y-4">
                  {/* IP Lockout */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <div>
                      <div className={`text-xs font-semibold ${isDark ? "text-white/80" : "text-black/80"}`}>Office IP Lockdown</div>
                      <div className={`text-[10px] ${isDark ? "text-white/30" : "text-black/45"}`}>Limit command approvals to whitelisted local subnets.</div>
                    </div>
                    <button
                      onClick={() => setIpLockout(!ipLockout)}
                      className={`w-10 h-5 rounded-full transition-colors flex items-center ${
                        ipLockout ? "bg-emerald-400" : isDark ? "bg-white/10" : "bg-black/10"
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full bg-white shadow transition-all transform ${
                          ipLockout ? "translate-x-5" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>

                  {/* Session Timeout */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
                    <div>
                      <div className={`text-xs font-semibold ${isDark ? "text-white/80" : "text-black/80"}`}>Inactivity Session Timeout</div>
                      <div className={`text-[10px] ${isDark ? "text-white/30" : "text-black/45"}`}>Auto-logout users when no mouse/keyboard activity is registered.</div>
                    </div>
                    <select
                      value={sessionTimeout}
                      onChange={(e) => setSessionTimeout(e.target.value)}
                      className={`text-xs font-mono px-2 py-1.5 rounded outline-none border transition-colors ${
                        isDark ? "bg-[#0c0d12] border-white/10 text-white focus:border-emerald-400/50" : "bg-black/5 border-black/10 text-black focus:border-emerald-500/50"
                      }`}
                    >
                      <option value="5m">5 minutes</option>
                      <option value="15m">15 minutes (Default)</option>
                      <option value="60m">1 hour</option>
                      <option value="never">Never Timeout</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Performance Tab */}
            {activeTab === "system" && (
              <div className="space-y-6">
                <div>
                  <h3 className={`text-sm font-semibold mb-1 ${isDark ? "text-white/90" : "text-black/90"}`}>System & Performance Diagnostics</h3>
                  <p className={`text-xs ${isDark ? "text-white/40" : "text-black/40"}`}>Manage local cache buffers and developer environment modes.</p>
                </div>

                <div className="space-y-4">
                  {/* Developer Mode */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <div>
                      <div className={`text-xs font-semibold ${isDark ? "text-white/80" : "text-black/80"}`}>Telemetry Verbose Mode</div>
                      <div className={`text-[10px] ${isDark ? "text-white/30" : "text-black/45"}`}>Log full JSON response bodies to browser developer tools.</div>
                    </div>
                    <button
                      onClick={() => setDeveloperMode(!developerMode)}
                      className={`w-10 h-5 rounded-full transition-colors flex items-center ${
                        developerMode ? "bg-emerald-400" : isDark ? "bg-white/10" : "bg-black/10"
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full bg-white shadow transition-all transform ${
                          developerMode ? "translate-x-5" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>

                  {/* Diagnostics Info */}
                  <div className="p-4 rounded border font-mono text-[10px] space-y-2 bg-[#0c0d12]/40 border-white/5">
                    <div className="flex justify-between">
                      <span className={isDark ? "text-white/30" : "text-black/40"}>App Version:</span>
                      <span className={isDark ? "text-white/70" : "text-black/70"}>v2.4.0-stable</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={isDark ? "text-white/30" : "text-black/40"}>Build Variant:</span>
                      <span className={isDark ? "text-white/70" : "text-black/70"}>Vite React Production</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={isDark ? "text-white/30" : "text-black/40"}>Active Mode:</span>
                      <span className="text-emerald-400 font-bold">{lowBandwidth ? "Low Bandwidth" : "Standard Engine"}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Actions inside Panel */}
            <div className="mt-8 pt-4 border-t border-white/5 flex flex-wrap justify-between items-center gap-3">
              <button
                onClick={handleReset}
                className={`text-[10px] font-mono px-3 py-1.5 rounded border transition-colors ${
                  isDark ? "border-white/15 text-white/50 hover:bg-white/5 hover:text-white/80" : "border-black/10 text-black/50 hover:bg-black/5 hover:text-black/80"
                }`}
              >
                Reset Default Values
              </button>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    alert("Local cache database cleared. Syncing complete.");
                  }}
                  className={`text-[10px] font-mono px-3 py-1.5 rounded border transition-colors ${
                    isDark ? "border-red-400/20 text-red-400 hover:bg-red-400/5" : "border-red-500/20 text-red-600 hover:bg-red-50"
                  }`}
                >
                  Clear Local Cache
                </button>
                <button
                  onClick={handleSave}
                  className={`text-[10px] font-mono px-4 py-1.5 rounded font-bold transition-all border ${
                    isDark
                      ? "bg-emerald-400/10 border-emerald-400/30 text-emerald-400 hover:bg-emerald-400/20"
                      : "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 hover:bg-emerald-500/20"
                  } ${lowBandwidth ? "" : "shadow-md hover:-translate-y-0.5"}`}
                >
                  Save Changes
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
