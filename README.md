# OpsDesk — Operations Command Centre

**Potens Frontend Intern Take-Home · Q2 · Operations Cockpit Dashboard**

---

## Running It

```bash
git clone https://github.com/kapil-45/potens-intern-frontend-kapil
cd potens-intern-frontend-kapil
npm install
npm run dev
```

Open `http://localhost:5173`. No environment variables or backend database required.

To build for production:
```bash
npm run build
npm run preview
```

---

## What It Does

OpsDesk is an information-first operations cockpit designed for senior operations coordinators to manage last-mile logistics, team coordination, system API health, and audit security out of a Pune-based hub.

The dashboard includes:
1. **Live Counter (top bar)** — Ticks every 4s (demo) / 30s (production) tracking pending deliveries. Includes an active trend sparkline.
2. **Action Items (left column)** — A queue of today's top 5 operational actions with one-line contexts, priority indicators, and interactive Approve/Hold states (complete with undos and progress bars).
3. **Anomaly Panel (right column)** — Real-time telemetry scanner flagging automated system anomalies with severity alerts, investigative dimming, and dismissal states.
4. **Full View Navigation** — A fully wired sidebar navigation panel supporting twelve complete views:
   - **Dashboard**: Core command center overview.
   - **Live Operations**: Live vehicle status feed, interactive CSS depot radar nodes, and auto-updating log streams.
   - **Alerts & Incident Queue**: Dense incident management feeds.
   - **Analytics**: Volume vs. SLA graphs, AI-driven operational insights, and compliance report export histories.
   - **Approvals**: Focused list of actions awaiting administrative approval.
   - **Deliveries**: Roster of active route shipments, driver details, and route health trackers.
   - **Team Coordination**: Real-time shift rosters, escalations, and active communication chat console.
   - **Integrations**: Gateway statuses (Razorpay, SAP ERP, etc.), webhooks, and secure authentication tokens.
   - **API Health**: Latency trackers, custom SVG throughput graphs, and HTTP error log streams.
   - **Audit Logs**: Filterable, searchable logs logging timestamped user operations.
   - **Settings**: Functional configuration tabs for notifications, timeouts, diagnostics, and caching.

---

## Design Decisions (Taste & Judgment)

### 1. Domain Choice: Pune Logistics
Pune is a major industrial and logistics hub in India. The mock data reflects real last-mile and cold-chain pain points: Satara bypass blackouts, Pune depot customs delays, Razorpay gateways, and Eicher/Tata transport fleets.

### 2. Monospace Dark Aesthetic (No Neon/Glassmorphism Gimmicks)
Designed for operations coordinators working long hours in high-pressure rooms. We chose `IBM Plex Mono` for dense, clean typography, and a dark theme (`#0f1117`) to reduce optical fatigue. High-contrast indicators (green/amber/red/sky) are reserved strictly for operational status signals.

### 3. Architecture: Zero Heavy Dependencies
To keep the bundle lightweight and the site fast under unstable networks, **no charting or mapping libraries were imported** (no Leaflet, Chart.js, or Recharts). The charts, sparklines, and maps were built completely from scratch using native HTML, CSS, Tailwind utility classes, and inline SVGs.

### 4. Localized Mock Data Scoping
To prevent `src/data.js` from becoming a bloated database, extensive view-specific mock JSON (e.g., webhook logs, shift rosters, API gateway endpoints) is declared locally within each view component. This keeps page loads fast and keeps components modular.

---

## Stretch Goals Implemented

- **Dark Mode (Non-Cosmetic)**: Default dark layout for night shifts, with a light theme toggle (`body.theme-light` applying soft gray values) for daytime office settings.
- **Keyboard Shortcuts (Power Users)**:
  - `J` / `K` to navigate up and down through today's Action Items.
  - `A` to Approve the selected item / `H` to Hold.
  - `/` to open search, and `Esc` to exit command search, notifications, or clear focus indices.
- **Low-Bandwidth Mode (Performance Switch)**:
  - Activated via the toggle at the bottom of the sidebar.
  - Instantly stops JavaScript-based telemetry log generation, scrolls, and updates.
  - Flattens components by removing glow shadows, box-shadows, and transitions.
  - Hides graphical elements like the Sparkline indicator for visual and rendering speed.

---

## What is Unfinished / Simulated (Honesty)

Transparency is a core value of this submission. Here is what is simulated vs. what is production-ready:
- **No Database Persistence**: All state adjustments (approvals, toggles, setting forms, dismissed logs) are managed via React state. They reset on page refresh. 
- **Bilingual Nuance**: Translation strings use correct regional terminology (Marathi for Pune), but translation keys inside complex dynamic charts default to bilingual English/Marathi formats. In production, a translation management system (like i18next) would load localized JSON files.
- **Static Settings Effects**: Saving settings in `SettingsView.jsx` pops up a success indicator toast and resets configurations, but they do not persist across reloads.

---

## What I'd Build Next

If given more time to scale this dashboard, the next priorities would be:
1. **Real-world Database & Persistence Layer**: Integrate a backend API or a serverless database (e.g., Supabase/PostgreSQL) and local storage caching to persist settings, action approvals/holds, and incident resolutions across sessions.
2. **Interactive Mapping & Route Drill-downs**: Replace the custom CSS/SVG depot radar node representation with an interactive map (e.g., using Leaflet or Mapbox) featuring real-time vehicle GPS ping updates and expandable route drill-down drawers.
3. **Structured Localization Framework**: Refactor translations to use a localization library (like `i18next`) and separate translation assets into dedicated JSON files instead of keeping them in memory, allowing scaling to more regional Indian languages (like Hindi or Tamil).
4. **WebSocket Telemetry Stream**: Connect the Live Operations logs, live counter, and Anomaly panel to WebSockets/SSE to receive actual real-time notifications and telemetry updates.

---

## AI Use Log

| Tool | Approx. Usage | Used For |
|------|--------------|----------|
| **Claude (claude.ai)** | ~20 messages | Core architecture scaffolding, initial dashboard widgets, layout layout choices, and README outline. |
| **Antigravity AI (IDE)** | ~18 turns | Pair programming to implement keyboard hook systems, wire the six missing views, verify theme/low-bandwidth checks, write custom SVG graphs, refine documentation requirements, and verify compilation builds. |
