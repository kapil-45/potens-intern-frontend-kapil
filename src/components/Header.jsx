import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import NotificationPanel from "./NotificationPanel";

export default function Header({ t }) {
  const { lang, setLang, toggleSearch, theme, toggleTheme } = useApp();
  const isDark = theme === "dark";
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hh = time.getHours().toString().padStart(2, "0");
  const mm = time.getMinutes().toString().padStart(2, "0");
  const ss = time.getSeconds().toString().padStart(2, "0");

  return (
    <header className={`border-b sticky top-0 z-30 backdrop-blur-sm ${
      isDark
        ? "border-white/[0.06] bg-[#0f1117]/90"
        : "border-black/[0.08] bg-[#f5f6f8]/90"
    }`}>
      <div className="px-6 py-3 flex items-center justify-between gap-4">
        {/* Left: Greeting + env badge */}
        <div className="flex items-center gap-3 min-w-0">
          <span className={`hidden md:block text-xs ${isDark ? "text-white/40" : "text-black/40"}`}>
            {t.greeting}, <span className={isDark ? "text-white/70" : "text-black/70"}>Ninad</span>
          </span>
          <span className="hidden md:inline-block text-[9px] font-bold tracking-widest px-2 py-0.5 rounded border border-emerald-400/20 text-emerald-400/60 bg-emerald-400/5">
            {t.envBadge}
          </span>
        </div>

        {/* Center: Search bar */}
        <button
          type="button"
          onClick={toggleSearch}
          className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all w-64 max-w-sm ${
            isDark
              ? "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
              : "border-black/10 bg-black/[0.02] hover:border-black/15 hover:bg-black/[0.04]"
          }`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={isDark ? "text-white/25" : "text-black/25"}>
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <span className={`text-[11px] flex-1 text-left truncate ${isDark ? "text-white/20" : "text-black/25"}`}>{t.searchPlaceholder}</span>
          <kbd className={`text-[10px] px-1.5 py-0.5 rounded font-mono border ${isDark ? "text-white/15 border-white/10" : "text-black/20 border-black/10"}`}>
            {t.searchHint}
          </kbd>
        </button>

        {/* Right: Clock + Theme + Notifications + Lang toggle */}
        <div className="flex items-center gap-3">
          {/* Clock */}
          <div className="hidden md:flex items-center gap-1.5">
            <span className={`text-sm font-bold tabular-nums tracking-widest ${isDark ? "text-white/60" : "text-black/50"}`}>
              {hh}<span className={`animate-pulse ${isDark ? "text-white/20" : "text-black/15"}`}>:</span>{mm}<span className={`animate-pulse ${isDark ? "text-white/20" : "text-black/15"}`}>:</span>{ss}
            </span>
          </div>

          <div className={`hidden md:block w-px h-4 ${isDark ? "bg-white/[0.08]" : "bg-black/[0.08]"}`} />

          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className={`p-1.5 rounded transition-colors ${
              isDark
                ? "text-white/40 hover:text-white/70"
                : "text-black/40 hover:text-black/70"
            }`}
          >
            {isDark ? (
              /* Sun icon */
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              /* Moon icon */
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          {/* Notifications */}
          <NotificationPanel t={t} />

          {/* Language toggle */}
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "mr" : "en")}
            className={`text-[10px] px-2.5 py-1 rounded border transition-all duration-150 tracking-wider ${
              isDark
                ? "border-white/15 text-white/40 hover:border-white/30 hover:text-white/70"
                : "border-black/15 text-black/40 hover:border-black/30 hover:text-black/70"
            }`}
          >
            {t.langToggle}
          </button>
        </div>
      </div>
    </header>
  );
}

