import { useState, useRef, useEffect, useMemo } from "react";
import { useApp } from "../context/AppContext";
import { NAV_ITEMS, ACTION_ITEMS, ANOMALIES } from "../data";

export default function CommandPalette({ t }) {
  const { searchOpen, setSearchOpen, setActivePage, theme } = useApp();
  const isDark = theme === "dark";
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef(null);

  // Build searchable items
  const allItems = useMemo(() => {
    const nav = Object.values(NAV_ITEMS)
      .flat()
      .map((item) => ({
        id: item.id,
        label: t?.nav?.[item.id] || item.label,
        type: "nav",
        action: () => setActivePage(item.id),
      }));

    const actions = ACTION_ITEMS.map((item) => ({
      id: item.id,
      label: item.title,
      type: "action",
      sub: item.id,
    }));

    const anomalies = ANOMALIES.map((item) => ({
      id: item.id,
      label: item.title,
      type: "anomaly",
      sub: item.source,
    }));

    return [...nav, ...actions, ...anomalies];
  }, [t, setActivePage]);

  const filtered = useMemo(() => {
    if (!query.trim()) return allItems.slice(0, 8);
    const q = query.toLowerCase();
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        (item.sub && item.sub.toLowerCase().includes(q))
    ).slice(0, 8);
  }, [query, allItems]);

  // Reset on open
  useEffect(() => {
    if (searchOpen) {
      setQuery("");
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  // Keyboard nav within palette
  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = filtered[selectedIdx];
      if (item?.action) item.action();
      setSearchOpen(false);
    } else if (e.key === "Escape") {
      setSearchOpen(false);
    }
  };

  if (!searchOpen) return null;

  const typeLabels = { nav: "Page", action: "Action", anomaly: "Anomaly" };

  return (
    <div
      className="fixed inset-0 z-[100] cmd-overlay flex items-start justify-center pt-[20vh]"
      onClick={(e) => { if (e.target === e.currentTarget) setSearchOpen(false); }}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div className={`w-full max-w-lg border rounded-xl shadow-2xl overflow-hidden ${isDark ? "bg-[#161920] border-white/10" : "bg-white border-black/10"}`}>
        {/* Search input */}
        <div className={`flex items-center gap-3 px-4 py-3 border-b ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={isDark ? "text-white/30" : "text-black/30"}>
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelectedIdx(0); }}
            onKeyDown={handleKeyDown}
            placeholder={t.searchPlaceholder}
            className={`flex-1 bg-transparent text-sm outline-none font-mono ${isDark ? "text-white/90 placeholder-white/25" : "text-black/90 placeholder-black/25"}`}
            autoComplete="off"
            spellCheck={false}
          />
          <kbd className={`text-[10px] px-1.5 py-0.5 rounded font-mono border ${isDark ? "text-white/20 border-white/10" : "text-black/20 border-black/10"}`}>
            ESC
          </kbd>
        </div>

        {/* Results */}
        <ul className="max-h-64 overflow-y-auto py-1" role="listbox">
          {filtered.length === 0 && (
            <li className={`px-4 py-6 text-center text-xs ${isDark ? "text-white/25" : "text-black/30"}`}>{t.noResults}</li>
          )}
          {filtered.map((item, idx) => (
            <li
              key={item.id}
              role="option"
              aria-selected={idx === selectedIdx}
              onClick={() => {
                if (item.action) item.action();
                setSearchOpen(false);
              }}
              onMouseEnter={() => setSelectedIdx(idx)}
              className={`
                flex items-center justify-between px-4 py-2 cursor-pointer text-xs
                ${idx === selectedIdx
                  ? isDark ? "bg-white/[0.04] text-white/90" : "bg-black/[0.04] text-black/90"
                  : isDark ? "text-white/50 hover:bg-white/[0.02]" : "text-black/50 hover:bg-black/[0.02]"
                }
              `}
            >
              <span className="truncate">{item.label}</span>
              <span className={`text-[10px] ml-2 flex-shrink-0 ${isDark ? "text-white/20" : "text-black/25"}`}>{typeLabels[item.type]}</span>
            </li>
          ))}
        </ul>

        {/* Footer hint */}
        <div className={`border-t px-4 py-2 flex items-center gap-3 text-[10px] ${isDark ? "border-white/[0.06] text-white/20" : "border-black/[0.06] text-black/25"}`}>
          <span>↑↓ Navigate</span>
          <span>↵ Select</span>
          <span>ESC Close</span>
        </div>
      </div>
    </div>
  );
}
