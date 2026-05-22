import { useState, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { NOTIFICATIONS } from "../data";

export default function NotificationPanel({ t }) {
  const { notificationsOpen, setNotificationsOpen, theme } = useApp();
  const isDark = theme === "dark";
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const panelRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Close on outside click
  useEffect(() => {
    if (!notificationsOpen) return;
    const handler = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setNotificationsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [notificationsOpen, setNotificationsOpen]);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const TYPE_ICONS = {
    alert: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-red-400">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
    escalation: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-amber-400">
        <polyline points="17 11 12 6 7 11" /><polyline points="17 18 12 13 7 18" />
      </svg>
    ),
    system: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-sky-400">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4" />
      </svg>
    ),
    workflow: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-violet-400">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  };

  return (
    <div className="relative" ref={panelRef}>
      {/* Bell button */}
      <button
        type="button"
        onClick={() => setNotificationsOpen(!notificationsOpen)}
        aria-label={`${t.notificationsTitle} ${unreadCount > 0 ? `(${unreadCount} unread)` : ""}`}
        className={`relative p-1.5 rounded transition-colors ${isDark ? "text-white/40 hover:text-white/70" : "text-black/40 hover:text-black/70"}`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-red-400 rounded-full text-[8px] font-bold text-white flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown panel */}
      {notificationsOpen && (
        <div className={`absolute right-0 top-full mt-2 w-80 border rounded-lg shadow-xl overflow-hidden z-50 ${isDark ? "bg-[#161920] border-white/10" : "bg-white border-black/10"}`}>
          {/* Header */}
          <div className={`flex items-center justify-between px-3.5 py-2.5 border-b ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
            <span className={`text-[11px] font-semibold ${isDark ? "text-white/70" : "text-black/70"}`}>{t.notificationsTitle}</span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className={`text-[10px] transition-colors ${isDark ? "text-white/25 hover:text-white/50" : "text-black/25 hover:text-black/50"}`}
              >
                {t.markAllRead}
              </button>
            )}
          </div>

          {/* Notifications list */}
          <ul className={`max-h-72 overflow-y-auto divide-y ${isDark ? "divide-white/[0.04]" : "divide-black/[0.06]"}`}>
            {notifications.map((ntf) => (
              <li
                key={ntf.id}
                onClick={() => markRead(ntf.id)}
                className={`
                  px-3.5 py-2.5 cursor-pointer transition-colors
                  ${ntf.read ? "opacity-50" : isDark ? "hover:bg-white/[0.02]" : "hover:bg-black/[0.02]"}
                `}
              >
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex-shrink-0">{TYPE_ICONS[ntf.type]}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-[11px] font-medium truncate ${isDark ? "text-white/80" : "text-black/80"}`}>{ntf.title}</span>
                      {!ntf.read && <span className="w-1.5 h-1.5 bg-sky-400 rounded-full flex-shrink-0" />}
                    </div>
                    <p className={`text-[10px] mt-0.5 line-clamp-2 ${isDark ? "text-white/35" : "text-black/40"}`}>{ntf.detail}</p>
                    <span className={`text-[9px] mt-1 block ${isDark ? "text-white/20" : "text-black/25"}`}>{ntf.time}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
