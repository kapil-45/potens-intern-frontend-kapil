import { useState, useEffect, useRef } from "react";
import { ACTION_ITEMS, PRIORITY_COLOR, TYPE_ICON, STATUS_STYLES } from "../data";
import { useApp } from "../context/AppContext";
import EmptyState from "./EmptyState";

export default function ActionItems({ t, actionStatesRef }) {
  const [states, setStates] = useState({}); // id -> 'approved' | 'held'
  const { selectedActionIndex, setSelectedActionIndex, theme } = useApp();
  const isDark = theme === "dark";
  const listRef = useRef(null);

  const act = (id, action) => {
    setStates((prev) => {
      if (prev[id] === action) return { ...prev, [id]: undefined }; // undo
      return { ...prev, [id]: action };
    });
  };

  // Expose approve/hold for keyboard shortcuts
  useEffect(() => {
    if (actionStatesRef) {
      actionStatesRef.current = {
        approve: (id) => act(id, "approved"),
        hold: (id) => act(id, "held"),
      };
    }
  });

  // Scroll selected item into view
  useEffect(() => {
    if (selectedActionIndex >= 0 && listRef.current) {
      const items = listRef.current.querySelectorAll("[data-action-item]");
      items[selectedActionIndex]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [selectedActionIndex]);

  const resolved = Object.values(states).filter(Boolean).length;

  return (
    <section className={`rounded-xl border overflow-hidden ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
      {/* Header */}
      <div className={`px-5 py-4 border-b flex items-center justify-between ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
        <div>
          <h2 className={`text-sm font-semibold tracking-wide ${isDark ? "text-white" : "text-black/90"}`}>{t.actionTitle}</h2>
          <p className={`text-xs mt-0.5 ${isDark ? "text-white/35" : "text-black/40"}`}>{t.actionSubtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-xs tabular-nums ${isDark ? "text-white/30" : "text-black/30"}`}>
            {resolved}/{ACTION_ITEMS.length}
          </span>
          {/* Progress bar */}
          <div className={`w-20 h-1 rounded-full overflow-hidden ${isDark ? "bg-white/10" : "bg-black/10"}`}>
            <div
              className="h-full bg-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${(resolved / ACTION_ITEMS.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Items */}
      <ul className={`divide-y ${isDark ? "divide-white/[0.04]" : "divide-black/[0.06]"}`} ref={listRef} role="list">
        {ACTION_ITEMS.map((item, idx) => {
          const state = states[item.id];
          const isResolved = !!state;
          const isSelected = selectedActionIndex === idx;
          const statusStyle = STATUS_STYLES[item.status];

          return (
            <li
              key={item.id}
              data-action-item
              tabIndex={0}
              onClick={() => setSelectedActionIndex(idx)}
              onFocus={() => setSelectedActionIndex(idx)}
              aria-label={`${item.priority} ${item.title}`}
              className={`
                px-5 py-4 transition-all duration-200 group relative cursor-pointer
                ${isResolved ? "opacity-40" : "opacity-100"}
                ${isSelected
                  ? isDark ? "bg-white/[0.03]" : "bg-black/[0.02]"
                  : isDark ? "hover:bg-white/[0.02]" : "hover:bg-black/[0.015]"
                }
              `}
            >
              {/* Selection indicator */}
              {isSelected && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-6 bg-emerald-400 rounded-r" />
              )}

              <div className="flex items-start gap-4">
                {/* Index + icon */}
                <div className="flex flex-col items-center gap-1 pt-0.5 min-w-[32px]">
                  <span className={`text-[10px] tabular-nums ${isDark ? "text-white/20" : "text-black/20"}`}>#{String(idx + 1).padStart(2, "0")}</span>
                  <span className="text-lg">{TYPE_ICON[item.type]}</span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded border tracking-widest ${PRIORITY_COLOR[item.priority]}`}
                    >
                      {item.priority}
                    </span>
                    {/* Status pill */}
                    <span className={`text-[9px] px-1.5 py-0.5 rounded border ${statusStyle?.class || ""}`}>
                      {t.status?.[item.status] || statusStyle?.label || item.status}
                    </span>
                    <span className={`text-sm font-medium leading-snug ${isDark ? "text-white/90" : "text-black/85"}`}>{item.title}</span>
                  </div>
                  <p className={`text-xs leading-relaxed ${isDark ? "text-white/40" : "text-black/45"}`}>{item.context}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className={`text-[10px] ${isDark ? "text-white/20" : "text-black/25"}`}>{item.id}</span>
                    <span className={`text-[10px] ${isDark ? "text-white/15" : "text-black/15"}`}>·</span>
                    <span className={`text-[10px] ${isDark ? "text-white/20" : "text-black/25"}`}>{item.age}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 min-w-[90px]">
                  {!isResolved ? (
                    <>
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); act(item.id, "approved"); }}
                        className="text-[11px] px-3 py-1.5 rounded bg-emerald-400/10 border border-emerald-400/30 text-emerald-400 hover:bg-emerald-400/20 transition-all duration-150 font-medium tracking-wide"
                      >
                        {t.approve}
                      </button>
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); act(item.id, "held"); }}
                        className="text-[11px] px-3 py-1.5 rounded bg-amber-400/10 border border-amber-400/30 text-amber-400 hover:bg-amber-400/20 transition-all duration-150 font-medium tracking-wide"
                      >
                        {t.hold}
                      </button>
                    </>
                  ) : (
                    <div className="flex flex-col items-end gap-1.5">
                      <span
                        className={`text-[11px] px-2.5 py-1 rounded border font-medium tracking-wide ${
                          state === "approved"
                            ? "text-emerald-400 border-emerald-400/30 bg-emerald-400/10"
                            : "text-amber-400 border-amber-400/30 bg-amber-400/10"
                        }`}
                      >
                        {state === "approved" ? t.approved : t.held}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); act(item.id, state); }}
                        className={`text-[10px] transition-colors underline underline-offset-2 ${isDark ? "text-white/25 hover:text-white/60" : "text-black/25 hover:text-black/60"}`}
                      >
                        {t.undoAction}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {resolved === ACTION_ITEMS.length && (
        <EmptyState icon="queue" message={t.allClear} />
      )}
    </section>
  );
}
