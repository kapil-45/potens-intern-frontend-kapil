import { useEffect, useCallback } from "react";
import { useApp } from "../context/AppContext";
import { ACTION_ITEMS } from "../data";

export default function useKeyboardShortcuts({ onApprove, onHold }) {
  const {
    selectedActionIndex,
    setSelectedActionIndex,
    setSearchOpen,
    setNotificationsOpen,
  } = useApp();

  const handler = useCallback(
    (e) => {
      // Don't capture when typing in inputs
      const tag = e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.target.isContentEditable) return;

      const key = e.key.toLowerCase();

      switch (key) {
        case "j": {
          e.preventDefault();
          setSelectedActionIndex((prev) => {
            const next = prev + 1;
            return next >= ACTION_ITEMS.length ? 0 : next;
          });
          break;
        }
        case "k": {
          e.preventDefault();
          setSelectedActionIndex((prev) => {
            const next = prev - 1;
            return next < 0 ? ACTION_ITEMS.length - 1 : next;
          });
          break;
        }
        case "a": {
          e.preventDefault();
          if (selectedActionIndex >= 0 && onApprove) {
            onApprove(ACTION_ITEMS[selectedActionIndex]?.id);
          }
          break;
        }
        case "h": {
          if (!e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            if (selectedActionIndex >= 0 && onHold) {
              onHold(ACTION_ITEMS[selectedActionIndex]?.id);
            }
          }
          break;
        }
        case "/": {
          e.preventDefault();
          setSearchOpen(true);
          break;
        }
        case "escape": {
          setSearchOpen(false);
          setNotificationsOpen(false);
          setSelectedActionIndex(-1);
          break;
        }
        default:
          break;
      }

      // Cmd/Ctrl + K
      if (key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    },
    [selectedActionIndex, onApprove, onHold, setSelectedActionIndex, setSearchOpen, setNotificationsOpen]
  );

  useEffect(() => {
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [handler]);
}
