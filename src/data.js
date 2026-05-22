export const ACTION_ITEMS = [
  {
    id: "ACT-001",
    title: "Bulk shipment #BLK-4821 clearance",
    context: "48 crates flagged at Pune depot — customs hold expires 14:00 today.",
    priority: "P0",
    type: "shipment",
    age: "2h ago",
    status: "waiting_approval",
  },
  {
    id: "ACT-002",
    title: "Vendor invoice ₹3.2L from FastFreight",
    context: "Payment due today. PO match confirmed. Finance awaiting ops sign-off.",
    priority: "P0",
    type: "finance",
    age: "3h ago",
    status: "waiting_approval",
  },
  {
    id: "ACT-003",
    title: "Driver reassignment for Route MH-12",
    context: "Primary driver reported sick. Backup pending your approval to dispatch.",
    priority: "P1",
    type: "fleet",
    age: "1h ago",
    status: "escalated",
  },
  {
    id: "ACT-004",
    title: "New client onboarding — Mehra Textiles",
    context: "KYC complete. Rate card awaiting ops head approval to activate account.",
    priority: "P1",
    type: "client",
    age: "5h ago",
    status: "pending",
  },
  {
    id: "ACT-005",
    title: "Warehouse zone C overtime extension",
    context: "Night shift crew requesting 2-hour OT to clear backlog from yesterday.",
    priority: "P2",
    type: "warehouse",
    age: "30m ago",
    status: "monitoring",
  },
];

export const ANOMALIES = [
  {
    id: "ANO-001",
    title: "Order spike: 340% above baseline",
    detail: "Nagpur hub received 847 orders in 2h vs. daily avg of 249. Possible data error or flash sale event.",
    severity: "high",
    flaggedAt: "06:42",
    source: "Order Management System",
    status: "investigating",
  },
  {
    id: "ANO-002",
    title: "Route MH-7 GPS blackout — 22 minutes",
    detail: "Vehicle KA-05-AB-1234 lost GPS signal near Satara bypass. Reappeared 22 min later, 8km off route.",
    severity: "high",
    flaggedAt: "07:15",
    source: "Fleet Tracker",
    status: "escalated",
  },
  {
    id: "ANO-003",
    title: "Payment gateway latency: 4.8s avg",
    detail: "Razorpay response time spiked at 08:10. 3 transactions timed out. Currently recovering.",
    severity: "medium",
    flaggedAt: "08:11",
    source: "Payments Monitor",
    status: "monitoring",
  },
  {
    id: "ANO-004",
    title: "Warehouse temp sensor offline — Zone B",
    detail: "Cold chain sensor B-04 not reporting since 05:30. Manual check not yet done.",
    severity: "medium",
    flaggedAt: "05:30",
    source: "Warehouse IoT",
    status: "pending",
  },
  {
    id: "ANO-005",
    title: "Low stock alert: bubble wrap (SKU-882)",
    detail: "Current stock 120 units. At current burn rate, 4 days of supply remain.",
    severity: "low",
    flaggedAt: "07:55",
    source: "Inventory System",
    status: "monitoring",
  },
];

export const PRIORITY_COLOR = {
  P0: "text-red-400 border-red-400/30 bg-red-400/10",
  P1: "text-amber-400 border-amber-400/30 bg-amber-400/10",
  P2: "text-sky-400 border-sky-400/30 bg-sky-400/10",
};

export const TYPE_ICON = {
  shipment: "📦",
  finance: "💰",
  fleet: "🚛",
  client: "🤝",
  warehouse: "🏭",
};

export const SEVERITY_STYLES = {
  high: {
    dot: "bg-red-400",
    badge: "text-red-400 bg-red-400/10 border-red-400/20",
    bar: "bg-red-400",
  },
  medium: {
    dot: "bg-amber-400",
    badge: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    bar: "bg-amber-400",
  },
  low: {
    dot: "bg-sky-400",
    badge: "text-sky-400 bg-sky-400/10 border-sky-400/20",
    bar: "bg-sky-400",
  },
};

export const STATUS_STYLES = {
  pending: {
    label: "Pending",
    class: "text-white/50 bg-white/5 border-white/10",
  },
  investigating: {
    label: "Investigating",
    class: "text-sky-400 bg-sky-400/10 border-sky-400/20",
  },
  escalated: {
    label: "Escalated",
    class: "text-red-400 bg-red-400/10 border-red-400/20",
  },
  resolved: {
    label: "Resolved",
    class: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  },
  waiting_approval: {
    label: "Waiting Approval",
    class: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  },
  monitoring: {
    label: "Monitoring",
    class: "text-violet-400 bg-violet-400/10 border-violet-400/20",
  },
};

export const METRICS_DATA = [
  { key: "opsCost", value: "₹18.4L", delta: "+2.3%", direction: "up" },
  { key: "deliverySLA", value: "96.2%", delta: "-0.4%", direction: "down" },
  { key: "escalationRate", value: "3.1%", delta: "+0.8%", direction: "up" },
  { key: "queueSpeed", value: "4.2m", delta: "-12%", direction: "down" },
  { key: "apiUptime", value: "99.94%", delta: "—", direction: "neutral" },
  { key: "costDelta", value: "-₹0.42L", delta: "vs prev", direction: "down" },
];

export const NOTIFICATIONS = [
  {
    id: "NTF-001",
    title: "SLA breach risk — Route MH-12",
    detail: "Delivery window closes in 45 minutes. Driver unassigned.",
    time: "2m ago",
    read: false,
    type: "alert",
  },
  {
    id: "NTF-002",
    title: "Escalation: Warehouse Zone B sensor",
    detail: "Auto-escalated after 6h unresolved. Requires manual check.",
    time: "18m ago",
    read: false,
    type: "escalation",
  },
  {
    id: "NTF-003",
    title: "API health recovered",
    detail: "Razorpay gateway response time normalized to 340ms.",
    time: "42m ago",
    read: true,
    type: "system",
  },
  {
    id: "NTF-004",
    title: "Shift handover pending",
    detail: "Night shift summary not yet submitted by Ops-Lead-B.",
    time: "1h ago",
    read: true,
    type: "workflow",
  },
  {
    id: "NTF-005",
    title: "Batch approval completed",
    detail: "12 vendor invoices auto-approved under ₹50K threshold.",
    time: "2h ago",
    read: true,
    type: "system",
  },
];

export const NAV_ITEMS = {
  overview: [
    { id: "dashboard", label: "Dashboard", icon: "grid" },
    { id: "live-ops", label: "Live Operations", icon: "activity" },
    { id: "alerts", label: "Alerts", icon: "bell", count: 3 },
    { id: "analytics", label: "Analytics", icon: "bar-chart" },
  ],
  workflow: [
    { id: "approvals", label: "Approvals", icon: "check-circle", count: 5 },
    { id: "deliveries", label: "Deliveries", icon: "truck" },
    { id: "incidents", label: "Incident Queue", icon: "alert-triangle", count: 2 },
    { id: "coordination", label: "Team Coordination", icon: "users" },
  ],
  system: [
    { id: "integrations", label: "Integrations", icon: "link" },
    { id: "api-health", label: "API Health", icon: "heart" },
    { id: "audit-logs", label: "Audit Logs", icon: "file-text" },
    { id: "settings", label: "Settings", icon: "settings" },
  ],
};

export const FLEET_STATUS = [
  { id: "KA-05-AB-1234", driver: "Ramesh K.", route: "MH-12", status: "active", eta: "14:30", delay: 0 },
  { id: "MH-12-CD-5678", driver: "Suresh P.", route: "GJ-04", status: "delayed", eta: "16:45", delay: 45 },
  { id: "DL-01-EF-9012", driver: "Amit S.", route: "UP-16", status: "idle", eta: "--", delay: 0 },
  { id: "TN-09-GH-3456", driver: "Vijay M.", route: "KA-01", status: "active", eta: "11:15", delay: -5 },
];

export const LIVE_LOGS = [
  { time: "12:04:12", type: "system", message: "Dispatch clearance granted for Route GJ-04." },
  { time: "12:03:45", type: "alert", message: "Fuel anomaly detected on KA-05-AB-1234 (Delta -12%)." },
  { time: "12:01:20", type: "info", message: "Vehicle TN-09-GH-3456 crossed checkpoint Alpha." },
  { time: "11:58:10", type: "alert", message: "Route MH-12 delayed due to heavy traffic on NH-48." },
  { time: "11:55:00", type: "system", message: "ETA updated for 14 active routes." },
];

export const ANALYTICS_INSIGHTS = [
  { title: "SLA Compliance", value: "94.2%", trend: "down", detail: "Route MH-12 delays increased by 14%." },
  { title: "Delivery Efficiency", value: "98.5%", trend: "up", detail: "Optimized routing reduced fuel cost by 4%." },
  { title: "Escalation Trends", value: "3.1%", trend: "up", detail: "Warehouse sensor anomalies up 2%." },
];

export const EXPORT_HISTORY = [
  { date: "2026-05-21", name: "Weekly Ops Report", size: "4.2 MB", status: "completed" },
  { date: "2026-05-20", name: "Compliance Summary", size: "1.8 MB", status: "completed" },
  { date: "2026-05-18", name: "Fleet Efficiency Data", size: "12.4 MB", status: "completed" },
  { date: "2026-05-15", name: "Vendor Audit Logs", size: "2.1 MB", status: "failed" },
];
