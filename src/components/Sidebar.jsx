import { useApp } from "../context/AppContext";
import { NAV_ITEMS } from "../data";

// Minimal SVG icons — no external dependency
const ICONS = {
  grid: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
    </svg>
  ),
  activity: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  ),
  bell: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  ),
  "bar-chart": (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="20" x2="12" y2="10" /><line x1="18" y1="20" x2="18" y2="4" /><line x1="6" y1="20" x2="6" y2="16" />
    </svg>
  ),
  "check-circle": (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  truck: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  ),
  "alert-triangle": (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  users: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  link: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  ),
  heart: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  "file-text": (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
    </svg>
  ),
  settings: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
  "chevrons-left": (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="11 17 6 12 11 7" /><polyline points="18 17 13 12 18 7" />
    </svg>
  ),
  "chevrons-right": (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="13 17 18 12 13 7" /><polyline points="6 17 11 12 6 7" />
    </svg>
  ),
  "log-out": (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  ),
};

function NavIcon({ name }) {
  return ICONS[name] || null;
}

function NavGroup({ label, items, collapsed, activePage, onNavigate, t, isDark }) {
  return (
    <div className="mb-1">
      {!collapsed && (
        <div className={`px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest ${isDark ? "text-white/25" : "text-black/30"}`}>
          {label}
        </div>
      )}
      {collapsed && <div className={`border-t mx-2 my-1.5 ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`} />}
      <ul role="list">
        {items.map((item) => {
          const isActive = activePage === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onNavigate(item.id)}
                title={collapsed ? (t?.nav?.[item.id] || item.label) : undefined}
                aria-label={t?.nav?.[item.id] || item.label}
                aria-current={isActive ? "page" : undefined}
                className={`
                  w-full flex items-center gap-2.5 px-3 py-1.5 text-[11px] rounded-md
                  transition-colors duration-150 relative group
                  ${isActive
                    ? isDark ? "text-white/90 bg-white/[0.06]" : "text-black/90 bg-black/[0.06]"
                    : isDark ? "text-white/40 hover:text-white/70 hover:bg-white/[0.03]" : "text-black/40 hover:text-black/70 hover:bg-black/[0.03]"
                  }
                  ${collapsed ? "justify-center px-0" : ""}
                `}
              >
                {/* Active indicator line */}
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-4 bg-emerald-400 rounded-r" />
                )}
                <span className={`flex-shrink-0 ${isActive ? "text-emerald-400" : ""}`}>
                  <NavIcon name={item.icon} />
                </span>
                {!collapsed && (
                  <>
                    <span className="truncate font-medium">{t?.nav?.[item.id] || item.label}</span>
                    {item.count && (
                      <span className={`ml-auto text-[10px] tabular-nums px-1.5 py-0.5 rounded ${isDark ? "text-white/25 bg-white/[0.06]" : "text-black/25 bg-black/[0.06]"}`}>
                        {item.count}
                      </span>
                    )}
                  </>
                )}
                {collapsed && item.count && (
                  <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-red-400 rounded-full" />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const SHIFT_COLORS = {
  "on-shift": "bg-emerald-400/15 text-emerald-400 border-emerald-400/20",
  "off-shift": "bg-white/5 text-white/40 border-white/10",
  break: "bg-amber-400/15 text-amber-400 border-amber-400/20",
};

export default function Sidebar({ t }) {
  const { sidebarCollapsed, toggleSidebar, activePage, setActivePage, shiftStatus, lowBandwidth, toggleLowBandwidth, theme } = useApp();
  const collapsed = sidebarCollapsed;
  const isDark = theme === "dark";

  return (
    <aside
      className={`
        fixed top-0 left-0 h-screen z-40
        border-r flex flex-col
        transition-all duration-200
        ${isDark ? "bg-[#0c0d12] border-white/[0.06]" : "bg-[#ebedf0] border-black/[0.06]"}
        ${collapsed ? "w-14" : "w-56"}
      `}
      role="navigation"
      aria-label="Main navigation"
    >
      {/* Brand */}
      <div className={`flex items-center gap-2.5 border-b h-[57px] flex-shrink-0 ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"} ${collapsed ? "justify-center px-2" : "px-4"}`}>
        <div className="w-6 h-6 rounded bg-emerald-400/20 flex items-center justify-center flex-shrink-0">
          <span className="text-emerald-400 text-[10px] font-bold">O</span>
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <div className={`text-xs font-bold tracking-tight ${isDark ? "text-white/90" : "text-black/90"}`}>{t.appName}</div>
            <div className={`text-[9px] uppercase tracking-widest truncate ${isDark ? "text-white/25" : "text-black/25"}`}>Ops Cockpit</div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-1.5 space-y-0.5">
        <NavGroup label={t.navOverview} items={NAV_ITEMS.overview} collapsed={collapsed} activePage={activePage} onNavigate={setActivePage} t={t} isDark={isDark} />
        <NavGroup label={t.navWorkflow} items={NAV_ITEMS.workflow} collapsed={collapsed} activePage={activePage} onNavigate={setActivePage} t={t} isDark={isDark} />
        <NavGroup label={t.navSystem} items={NAV_ITEMS.system} collapsed={collapsed} activePage={activePage} onNavigate={setActivePage} t={t} isDark={isDark} />
      </nav>

      {/* Bottom section */}
      <div className={`border-t flex-shrink-0 ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
        {/* Low bandwidth toggle */}
        <div className={`flex items-center gap-2 py-2 ${collapsed ? "justify-center px-2" : "px-3"}`}>
          <button
            type="button"
            onClick={toggleLowBandwidth}
            title={t.lowBandwidthLabel}
            aria-label={t.lowBandwidthLabel}
            className={`
              relative w-7 h-4 rounded-full transition-colors duration-150 flex-shrink-0
              ${lowBandwidth ? "bg-emerald-400/30" : isDark ? "bg-white/10" : "bg-black/10"}
            `}
          >
            <span
              className={`
                absolute top-0.5 w-3 h-3 rounded-full transition-all duration-150
                ${lowBandwidth ? "left-3.5 bg-emerald-400" : isDark ? "left-0.5 bg-white/40" : "left-0.5 bg-black/30"}
              `}
            />
          </button>
          {!collapsed && (
            <span className={`text-[10px] ${isDark ? "text-white/30" : "text-black/30"}`}>{t.lowBandwidthLabel}</span>
          )}
        </div>

        {/* Collapse toggle */}
        <div className={`flex items-center py-2 ${collapsed ? "justify-center px-2" : "px-3"}`}>
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={`p-1 rounded transition-colors ${isDark ? "text-white/25 hover:text-white/50" : "text-black/25 hover:text-black/50"}`}
          >
            <NavIcon name={collapsed ? "chevrons-right" : "chevrons-left"} />
          </button>
        </div>

        {/* User profile */}
        <div className={`flex items-center gap-2.5 py-3 border-t ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"} ${collapsed ? "justify-center px-2" : "px-3"}`}>
          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${isDark ? "bg-white/10 text-white/60" : "bg-black/10 text-black/60"}`}>
            N
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <div className={`text-[11px] font-medium truncate ${isDark ? "text-white/70" : "text-black/70"}`}>Ninad</div>
              <span className={`inline-block text-[9px] px-1.5 py-0.5 rounded border mt-0.5 ${SHIFT_COLORS[shiftStatus]}`}>
                {t.shiftStatus[shiftStatus]}
              </span>
            </div>
          )}
          {!collapsed && (
            <button
              type="button"
              aria-label={t.logout}
              title={t.logout}
              className={`p-1 transition-colors ${isDark ? "text-white/20 hover:text-white/50" : "text-black/20 hover:text-black/50"}`}
            >
              <NavIcon name="log-out" />
            </button>
          )}
        </div>

        {/* Environment badge */}
        <div className={`pb-2.5 ${collapsed ? "text-center px-1" : "px-3"}`}>
          <span className={`inline-block text-[9px] font-bold tracking-widest px-2 py-0.5 rounded border border-emerald-400/20 text-emerald-400/60 bg-emerald-400/5 ${collapsed ? "px-1" : ""}`}>
            {collapsed ? "PRD" : t.envBadge}
          </span>
        </div>
      </div>
    </aside>
  );
}
