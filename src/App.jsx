import { useRef, useCallback, useEffect, useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import ActionItems from "./components/ActionItems";
import AnomalyPanel from "./components/AnomalyPanel";
import LiveCounter from "./components/LiveCounter";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MetricsPanel from "./components/MetricsPanel";
import CommandPalette from "./components/CommandPalette";
import KeyboardHint from "./components/KeyboardHint";
import EmptyState from "./components/EmptyState";
import { SkeletonCounter, SkeletonMetrics, SkeletonCard } from "./components/SkeletonLoader";
import useKeyboardShortcuts from "./hooks/useKeyboardShortcuts";
import { en, mr } from "./i18n";

import LiveOpsView from "./views/LiveOpsView";
import AnalyticsView from "./views/AnalyticsView";
import DeliveriesView from "./views/DeliveriesView";
import TeamCoordinationView from "./views/TeamCoordinationView";
import IntegrationsView from "./views/IntegrationsView";
import ApiHealthView from "./views/ApiHealthView";
import AuditLogsView from "./views/AuditLogsView";
import SettingsView from "./views/SettingsView";

// --- Views ---

function DashboardView({ t, actionStatesRef }) {
  return (
    <>
      <LiveCounter t={t} />
      <MetricsPanel t={t} />
      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-12 lg:col-span-7">
          <ActionItems t={t} actionStatesRef={actionStatesRef} />
        </div>
        <div className="col-span-12 lg:col-span-5">
          <AnomalyPanel t={t} />
        </div>
      </div>
    </>
  );
}

function AlertsView({ t }) {
  return (
    <div className="animate-fade-in">
      <AnomalyPanel t={t} />
    </div>
  );
}

function ApprovalsView({ t, actionStatesRef }) {
  return (
    <div className="animate-fade-in">
      <ActionItems t={t} actionStatesRef={actionStatesRef} />
    </div>
  );
}

function GenericView({ title, message, isDark }) {
  return (
    <section className={`animate-fade-in rounded-xl border overflow-hidden min-h-[60vh] flex flex-col items-center justify-center p-8 ${isDark ? "border-white/10 bg-[#161920]" : "border-black/[0.08] bg-white"}`}>
       <h2 className={`text-xl font-semibold mb-2 ${isDark ? "text-white/90" : "text-black/80"}`}>{title}</h2>
       <EmptyState icon="sync" message={message || "Module loading..."} />
    </section>
  );
}

// --- Main Layout ---

function DashboardContent() {
  const { lang, sidebarCollapsed, isLoading, theme, activePage, lowBandwidth } = useApp();
  const t = lang === "en" ? en : mr;
  const isDark = theme === "dark";
  const actionStatesRef = useRef(null);
  
  // Transition key to trigger fade-in animation
  const [viewKey, setViewKey] = useState(activePage);
  
  useEffect(() => {
    setViewKey(activePage);
  }, [activePage]);

  const handleApprove = useCallback((id) => {
    actionStatesRef.current?.approve(id);
  }, []);

  const handleHold = useCallback((id) => {
    actionStatesRef.current?.hold(id);
  }, []);

  useKeyboardShortcuts({ onApprove: handleApprove, onHold: handleHold });

  const renderView = () => {
    switch (activePage) {
      case "dashboard":
        return <DashboardView t={t} actionStatesRef={actionStatesRef} />;
      case "live-ops":
        return <LiveOpsView t={t} isDark={isDark} />;
      case "alerts":
      case "incidents":
        return <AlertsView t={t} />;
      case "analytics":
        return <AnalyticsView t={t} isDark={isDark} lowBandwidth={lowBandwidth} />;
      case "approvals":
        return <ApprovalsView t={t} actionStatesRef={actionStatesRef} />;
      case "deliveries":
        return <DeliveriesView isDark={isDark} lowBandwidth={lowBandwidth} />;
      case "coordination":
        return <TeamCoordinationView isDark={isDark} lowBandwidth={lowBandwidth} />;
      case "integrations":
        return <IntegrationsView isDark={isDark} lowBandwidth={lowBandwidth} />;
      case "api-health":
        return <ApiHealthView isDark={isDark} lowBandwidth={lowBandwidth} />;
      case "audit-logs":
        return <AuditLogsView isDark={isDark} lowBandwidth={lowBandwidth} />;
      case "settings":
        return <SettingsView isDark={isDark} lowBandwidth={lowBandwidth} />;
      default:
        return <GenericView title="System Module" message="Data syncing in progress..." isDark={isDark} />;
    }
  };

  return (
    <div className={`min-h-screen font-mono ${isDark ? "bg-[#0f1117] text-white" : "bg-[#f5f6f8] text-[#1a1a2e]"}`}>
      <Sidebar t={t} />
      <CommandPalette t={t} />

      {/* Main content area */}
      <div
        className={`transition-all duration-200 ${
          sidebarCollapsed ? "ml-14" : "ml-14 lg:ml-56"
        }`}
      >
        <Header t={t} />

        <main className="max-w-[1400px] mx-auto px-4 lg:px-6 py-5 space-y-5" key={viewKey}>
          {isLoading ? (
            <>
              <SkeletonCounter />
              <SkeletonMetrics />
              <div className="grid grid-cols-12 gap-5">
                <div className="col-span-12 lg:col-span-7">
                  <SkeletonCard />
                </div>
                <div className="col-span-12 lg:col-span-5">
                  <SkeletonCard />
                </div>
              </div>
            </>
          ) : (
            renderView()
          )}

          {/* Keyboard hint */}
          <KeyboardHint t={t} />
        </main>
      </div>

      {/* Low Bandwidth Global Indicator */}
      {lowBandwidth && (
        <div className={`fixed bottom-4 right-4 z-50 px-3 py-1.5 rounded-full border text-[10px] font-mono tracking-wide shadow-lg ${isDark ? "bg-[#161920] border-amber-500/30 text-amber-500" : "bg-amber-50 border-amber-200 text-amber-700"}`}>
          Low Bandwidth Mode Active
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <DashboardContent />
    </AppProvider>
  );
}
