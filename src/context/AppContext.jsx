import { createContext, useContext, useState, useCallback, useEffect } from "react";

const AppContext = createContext(null);

const STORAGE_KEY_LB = "opsdesk-low-bandwidth";
const STORAGE_KEY_SIDEBAR = "opsdesk-sidebar-collapsed";
const STORAGE_KEY_THEME = "opsdesk-theme";

export function AppProvider({ children }) {
  // Language
  const [lang, setLang] = useState("en");

  // Theme (dark default)
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem(STORAGE_KEY_THEME) || "dark"; } catch { return "dark"; }
  });

  // Sidebar
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try { return localStorage.getItem(STORAGE_KEY_SIDEBAR) === "true"; } catch { return false; }
  });
  const [activePage, setActivePage] = useState("dashboard");

  // Low bandwidth mode
  const [lowBandwidth, setLowBandwidth] = useState(() => {
    try { return localStorage.getItem(STORAGE_KEY_LB) === "true"; } catch { return false; }
  });

  // Command palette
  const [searchOpen, setSearchOpen] = useState(false);

  // Notifications
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // Keyboard navigation
  const [selectedActionIndex, setSelectedActionIndex] = useState(-1);

  // Shift status
  const [shiftStatus, setShiftStatus] = useState("on-shift"); // on-shift | off-shift | break

  // Loading state (initial load simulation)
  const [isLoading, setIsLoading] = useState(true);

  // Persist low bandwidth
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY_LB, lowBandwidth); } catch {}
    if (lowBandwidth) {
      document.body.classList.add("low-bandwidth");
    } else {
      document.body.classList.remove("low-bandwidth");
    }
  }, [lowBandwidth]);

  // Persist theme
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY_THEME, theme); } catch {}
    document.body.classList.remove("theme-dark", "theme-light");
    document.body.classList.add(`theme-${theme}`);
  }, [theme]);

  // Persist sidebar
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY_SIDEBAR, sidebarCollapsed); } catch {}
  }, [sidebarCollapsed]);

  // Simulate initial load
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const toggleSidebar = useCallback(() => setSidebarCollapsed(p => !p), []);
  const toggleLowBandwidth = useCallback(() => setLowBandwidth(p => !p), []);
  const toggleSearch = useCallback(() => setSearchOpen(p => !p), []);
  const toggleNotifications = useCallback(() => setNotificationsOpen(p => !p), []);
  const toggleTheme = useCallback(() => setTheme(p => p === "dark" ? "light" : "dark"), []);

  const value = {
    lang, setLang,
    theme, setTheme, toggleTheme,
    sidebarCollapsed, setSidebarCollapsed, toggleSidebar,
    activePage, setActivePage,
    lowBandwidth, setLowBandwidth, toggleLowBandwidth,
    searchOpen, setSearchOpen, toggleSearch,
    notificationsOpen, setNotificationsOpen, toggleNotifications,
    selectedActionIndex, setSelectedActionIndex,
    shiftStatus, setShiftStatus,
    isLoading, setIsLoading,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
