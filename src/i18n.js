export const en = {
  // Header
  appName: "OpsDesk",
  tagline: "Operations Command Centre",
  langToggle: "मराठी",
  greeting: "Good morning",
  date: new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" }),

  // Environment
  envBadge: "PRODUCTION",

  // Search
  searchPlaceholder: "Search commands, actions…",
  searchHint: "⌘K",
  noResults: "No results found",

  // Live Counter
  liveMetric: "Pending Deliveries",
  liveSubtext: "in last 60 minutes · updates every 30s",
  onTrack: "On Track",
  warning: "Needs Attention",
  critical: "Critical",

  // Action Items
  actionTitle: "Needs Action Today",
  actionSubtitle: "Top 5 items requiring your decision",
  approve: "Approve",
  hold: "Hold",
  approved: "Approved",
  held: "On Hold",
  undoAction: "Undo",
  priority: "Priority",
  context: "Context",
  allClear: "All items resolved for today.",

  // Anomaly Panel
  anomalyTitle: "Flagged Anomalies",
  anomalySubtitle: "Detected by automated systems",
  severity: {
    high: "High",
    medium: "Medium",
    low: "Low",
  },
  flaggedAt: "Flagged at",
  dismiss: "Dismiss",
  investigate: "Investigate",
  investigated: "Under Review",
  noAnomalies: "No anomalies flagged.",

  // Sidebar nav groups
  navOverview: "Overview",
  navWorkflow: "Workflow",
  navSystem: "System",

  // Sidebar nav items
  nav: {
    dashboard: "Dashboard",
    "live-ops": "Live Operations",
    alerts: "Alerts",
    analytics: "Analytics",
    approvals: "Approvals",
    deliveries: "Deliveries",
    incidents: "Incident Queue",
    coordination: "Team Coordination",
    integrations: "Integrations",
    "api-health": "API Health",
    "audit-logs": "Audit Logs",
    settings: "Settings",
  },

  // Sidebar bottom
  shiftStatus: {
    "on-shift": "On Shift",
    "off-shift": "Off Shift",
    break: "On Break",
  },
  logout: "Log out",

  // Metrics panel
  metricsTitle: "Operational Telemetry",
  metricsSubtitle: "Current period performance",
  metrics: {
    opsCost: "Monthly Ops Cost",
    deliverySLA: "Delivery SLA",
    escalationRate: "Escalation Rate",
    queueSpeed: "Queue Speed",
    apiUptime: "API Uptime",
    costDelta: "Cost Delta",
  },

  // Status labels
  status: {
    pending: "Pending",
    investigating: "Investigating",
    escalated: "Escalated",
    resolved: "Resolved",
    waiting_approval: "Waiting Approval",
    monitoring: "Monitoring",
  },

  // Notifications
  notificationsTitle: "Notifications",
  markAllRead: "Mark all read",
  noNotifications: "No new notifications",

  // Low bandwidth
  lowBandwidthLabel: "Low Bandwidth",

  // Keyboard hints
  keyboardHint: "J/K Navigate · A Approve · H Hold · / Search",

  // Loading / Empty states
  loading: "Syncing operational data…",
  emptyQueue: "Queue is clear — no pending items.",
  emptyAlerts: "No alerts flagged — systems nominal.",
  syncing: "Syncing with upstream systems…",
};

export const mr = {
  // Header
  appName: "ऑप्सडेस्क",
  tagline: "संचालन नियंत्रण केंद्र",
  langToggle: "English",
  greeting: "शुभ प्रभात",
  date: new Date().toLocaleDateString("mr-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" }),

  // Environment
  envBadge: "PRODUCTION",

  // Search
  searchPlaceholder: "शोधा…",
  searchHint: "⌘K",
  noResults: "परिणाम नाहीत",

  // Live Counter
  liveMetric: "प्रलंबित डिलिव्हरी",
  liveSubtext: "गेल्या ६० मिनिटांत · दर ३० सेकंदांनी अपडेट",
  onTrack: "सामान्य",
  warning: "लक्ष द्या",
  critical: "गंभीर",

  // Action Items
  actionTitle: "आजची कारवाई",
  actionSubtitle: "निर्णयाची आवश्यकता असलेल्या शीर्ष ५ बाबी",
  approve: "मंजूर करा",
  hold: "थांबवा",
  approved: "मंजूर",
  held: "प्रलंबित",
  undoAction: "पूर्ववत करा",
  priority: "प्राधान्य",
  context: "संदर्भ",
  allClear: "आजचे सर्व प्रश्न सुटले आहेत.",

  // Anomaly Panel
  anomalyTitle: "चिन्हांकित विसंगती",
  anomalySubtitle: "स्वयंचलित प्रणालींनी शोधलेले",
  severity: {
    high: "उच्च",
    medium: "मध्यम",
    low: "कमी",
  },
  flaggedAt: "चिन्हांकित",
  dismiss: "रद्द करा",
  investigate: "तपास करा",
  investigated: "पुनरावलोकनाधीन",
  noAnomalies: "कोणत्याही विसंगती आढळल्या नाहीत.",

  // Sidebar nav groups
  navOverview: "सारांश",
  navWorkflow: "कार्यप्रवाह",
  navSystem: "प्रणाली",

  // Sidebar nav items
  nav: {
    dashboard: "डॅशबोर्ड",
    "live-ops": "लाइव्ह ऑपरेशन्स",
    alerts: "सूचना",
    analytics: "Analytics",
    approvals: "मंजुरी",
    deliveries: "डिलिव्हरी",
    incidents: "घटना रांग",
    coordination: "टीम समन्वय",
    integrations: "Integrations",
    "api-health": "API Health",
    "audit-logs": "Audit Logs",
    settings: "सेटिंग्ज",
  },

  // Sidebar bottom
  shiftStatus: {
    "on-shift": "शिफ्टवर",
    "off-shift": "शिफ्ट संपली",
    break: "ब्रेकवर",
  },
  logout: "बाहेर पडा",

  // Metrics panel
  metricsTitle: "संचालन टेलिमेट्री",
  metricsSubtitle: "चालू कालावधी कामगिरी",
  metrics: {
    opsCost: "मासिक ऑप्स खर्च",
    deliverySLA: "डिलिव्हरी SLA",
    escalationRate: "एस्केलेशन दर",
    queueSpeed: "रांग वेग",
    apiUptime: "API Uptime",
    costDelta: "खर्च बदल",
  },

  // Status labels
  status: {
    pending: "प्रलंबित",
    investigating: "तपासाधीन",
    escalated: "वाढवलेले",
    resolved: "निराकरण",
    waiting_approval: "मंजुरी प्रतीक्षा",
    monitoring: "निरीक्षण",
  },

  // Notifications
  notificationsTitle: "सूचना",
  markAllRead: "सर्व वाचलेले",
  noNotifications: "नवीन सूचना नाहीत",

  // Low bandwidth
  lowBandwidthLabel: "कमी बँडविड्थ",

  // Keyboard hints
  keyboardHint: "J/K नेव्हिगेट · A मंजूर · H थांबवा · / शोधा",

  // Loading / Empty states
  loading: "डेटा सिंक होत आहे…",
  emptyQueue: "रांग रिकामी — प्रलंबित बाबी नाहीत.",
  emptyAlerts: "सूचना नाहीत — सर्व प्रणाली सामान्य.",
  syncing: "अपस्ट्रीम प्रणालींशी सिंक होत आहे…",
};
