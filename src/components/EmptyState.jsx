import { useApp } from "../context/AppContext";

export default function EmptyState({ icon, message, sub }) {
  const { theme } = useApp();
  const isDark = theme === "dark";

  return (
    <div className="flex flex-col items-center justify-center py-10 px-6">
      <div className={`mb-3 ${isDark ? "text-white/10" : "text-black/10"}`}>
        {icon === "queue" && (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        )}
        {icon === "alert" && (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        )}
        {icon === "sync" && (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
            <polyline points="23 4 23 10 17 10" />
            <polyline points="1 20 1 14 7 14" />
            <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
          </svg>
        )}
      </div>
      <p className={`text-xs text-center ${isDark ? "text-white/30" : "text-black/40"}`}>{message}</p>
      {sub && <p className={`text-[10px] mt-1 text-center ${isDark ? "text-white/15" : "text-black/20"}`}>{sub}</p>}
    </div>
  );
}
