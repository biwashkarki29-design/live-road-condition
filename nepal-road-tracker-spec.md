# Nepal Road Watch — सडक अवस्था
## Product Requirements & Build Specification

---

## 1. Project Overview

**Nepal Road Watch** is a real-time road condition tracking platform for Nepal. It helps drivers, bus operators, truckers, and travelers understand current road disruptions — landslides, construction zones, accidents, and closures — and find alternative routes to avoid them.

**Target audiences:**
- Nepali citizens traveling within Nepal
- Nepali diaspora planning trips home
- Truck and bus operators on major highways
- Tourism operators and trekking agencies

**Languages:** Nepali (Devanagari script) + English, with a toggle switch in the navbar.

---

## 2. Core Features

### 2.1 Live Interactive Map
- Full-screen map of Nepal using **Leaflet.js** + **OpenStreetMap** tiles
- Color-coded incident pins on major highways:
  - 🔴 Red = Landslide
  - 🟡 Amber = Construction
  - 🔵 Blue = Accident
  - ⚫ Gray = Road closure
- Clickable pins that open an incident detail panel
- Filter toggles to show/hide each incident type
- Auto-refresh every 2 minutes

### 2.2 Incident Feed (Sidebar)
- Scrollable list of all active incidents, sorted by severity + recency
- Each incident card shows:
  - Incident type badge (color-coded)
  - Road name and section
  - Estimated delay (e.g. "+3 hr delay")
  - Time reported
  - Current status (blocked / single lane / clearing)
  - Link to alternative route

### 2.3 Route Checker
- Search bar: user enters origin and destination
- System checks if any active incidents lie on that route
- Returns:
  - Current road status
  - Estimated extra travel time
  - Suggested alternative route(s) with ETA comparison

### 2.4 Incident Reporting (Crowd-sourced)
- "Report an incident" button — always visible
- Report form fields:
  - Incident type (landslide / construction / accident / flood / other)
  - Location (map pin drop or text input)
  - Description (optional, short text)
  - Photo upload (optional)
  - Phone number (optional, for follow-up)
- Reports go into a moderation queue before appearing on the map
- SMS reporting: users text a shortcode (e.g. "TEXT BLOCK to 4343")

### 2.5 Alerts & Notifications
- Monsoon season alert banner (June–September) at the top of every page
- Push notifications (web) for subscribed routes
- SMS alert subscription by highway (e.g. "Alert me for Prithvi Highway")
- Email digest option (daily summary of active incidents)

### 2.6 Highway-Specific Pages
Dedicated pages for each major highway:
- Prithvi Highway (Kathmandu–Pokhara)
- Arniko Highway (Kathmandu–Chinese border)
- BP Highway (Kathmandu–Birgunj)
- Siddhartha Highway (Pokhara–Bhairahawa)
- Tribhuvan Highway (Kathmandu–Birgunj old road)
- Mahendra Highway (East–West)

Each page shows: current incidents, historical closure frequency, road quality rating, and average travel time.

---

## 3. UI Layout & Design

### 3.1 Navbar
```
[Logo: सडक अवस्था · Nepal Road Watch]   [Live map] [Highways] [Report] [Alerts]   [EN | नेपाली]
```

### 3.2 Alert Banner (conditional — monsoon season or active major incident)
```
[!] Monsoon alert: High landslide risk on Prithvi Highway (Mugling–Narayanghat) — updated 14 min ago
```
- Background: amber (#FAEEDA), text: dark amber (#633806)
- Dismissible per session

### 3.3 Search Bar
```
[Search a route, highway, or district...............] [Check route]
[Landslides ×] [Construction ×] [Accidents ×] [Closures ×]   ← filter pills
```

### 3.4 Main Layout (desktop)
```
┌─────────────────────────────────┬──────────────────┐
│                                 │  Active incidents │
│         LIVE MAP                │  ─────────────── │
│   (Leaflet.js, full height)     │  [incident cards] │
│                                 │  [incident cards] │
│   📍 pins on roads              │  [incident cards] │
│                                 │  [incident cards] │
└─────────────────────────────────┴──────────────────┘
│ 2 landslides │ 2 construction │ 1 accident │ 1 closure │ Last updated 2 min ago │ [Report an incident] │
```

### 3.5 Incident Detail Panel (on pin click)
Slide-in panel from the right:
```
[← Back]                          [Landslide — SEVERE]
Mugling–Narayanghat, Prithvi Highway
Reported: 22 minutes ago by 3 sources

Status:        Road fully blocked
Delay:         +3 hours estimated
Affected:      Kathmandu ↔ Pokhara direction

[View alternative route →]

Alternative: via Trishuli–Benighat road (+45 min extra vs normal)

📷 [Photo if submitted]
Updates: Road clearing crew dispatched (1 hr ago)
```

### 3.6 Alternative Route View
```
Your route:  Kathmandu → Pokhara via Prithvi Highway
─────────────────────────────────────────────────────
❌  Prithvi Hwy (direct)      BLOCKED — landslide at Mugling
    Normal time: 6 hr          Current: road closed

✅  Via Trishuli–Benighat      CLEAR
    Distance: +22 km           Est. time: 7 hr 15 min

✅  Via Tribhuvan Hwy          SLOW — construction at Daman
    Distance: +45 km           Est. time: 8 hr 30 min
```

### 3.7 Mobile Layout
- Map takes full screen
- Incident feed accessible via bottom sheet (swipe up)
- Sticky "Report" button bottom-right
- Offline mode: last cached data shown with timestamp

---

## 4. Data Sources & Integration

### 4.1 Primary Data Sources
| Source | Data type | Update frequency |
|--------|-----------|-----------------|
| Department of Roads (DoR) Nepal | Construction zones, planned closures | Weekly |
| NDRRMA (Disaster Risk Reduction) | Landslide alerts, disaster events | Real-time feed |
| DHM (Dept of Hydrology & Meteorology) | Rain/weather data | Hourly |
| OpenStreetMap Nepal | Road network geometry | Static + edits |
| Crowd reports (own users) | All incident types | Real-time |
| ISRO / Sentinel satellite | Landslide detection (future) | Daily |

### 4.2 Data Model

**Incident object:**
```json
{
  "id": "INC-2025-00412",
  "type": "landslide",
  "severity": "severe",
  "highway": "Prithvi Highway",
  "section": "Mugling–Narayanghat",
  "lat": 27.9654,
  "lng": 84.5321,
  "reported_at": "2025-07-14T08:22:00Z",
  "updated_at": "2025-07-14T09:41:00Z",
  "status": "blocked",
  "delay_minutes": 180,
  "source": "crowd + NDRRMA",
  "description": "Large landslide blocking both lanes near km 117",
  "photo_url": "https://...",
  "alternative_routes": ["route_id_1", "route_id_2"],
  "verified": true
}
```

---

## 5. Tech Stack Recommendation

### Frontend
- **Framework:** Next.js 14 (App Router) — for SSR, SEO, and fast page loads
- **Map:** Leaflet.js with OpenStreetMap tiles (free, works offline)
- **Routing engine:** OpenRouteService API or OSRM (open source)
- **Styling:** Tailwind CSS
- **Language toggle:** next-intl for i18n (English + Nepali)
- **Push notifications:** Web Push API + service worker

### Backend
- **Runtime:** Node.js with Express or Next.js API routes
- **Database:** PostgreSQL + PostGIS (for geospatial queries)
- **Cache:** Redis (for live incident data, fast reads)
- **Queue:** BullMQ (for report moderation queue)

### Infrastructure
- **Hosting:** Vercel (frontend) + Railway or Render (backend)
- **Storage:** Cloudflare R2 (user-uploaded photos)
- **SMS:** Sparrow SMS (Nepal's leading SMS gateway) or Twilio
- **Auth:** Simple OTP via SMS for report submission

### APIs to integrate
- `https://openrouteservice.org/` — alternative route calculation
- `https://nominatim.openstreetmap.org/` — geocoding (place name → coordinates)
- `https://api.met.no/` or DHM Nepal — weather/rain data
- NDRRMA Nepal open data portal — disaster alerts

---

## 6. Pages & Routes

```
/                          → Homepage (map + incident feed)
/highway/[slug]            → Highway-specific page (e.g. /highway/prithvi)
/incident/[id]             → Individual incident detail page
/report                    → Report an incident form
/alerts                    → Manage alert subscriptions
/about                     → About the project, data sources
/api/incidents             → GET all active incidents (JSON)
/api/incidents/[id]        → GET single incident
/api/report                → POST new crowd report
/api/route-check           → POST origin+destination → route status
```

---

## 7. Key UX Decisions

| Decision | Choice | Reason |
|----------|--------|--------|
| Map library | Leaflet.js (not Google Maps) | Free, works on low bandwidth, OSM data covers Nepal well |
| SMS reporting | Yes (shortcode) | Many rural users don't have smartphones |
| Offline mode | Yes (service worker cache) | Connectivity drops in mountain areas |
| Moderation | Human review queue | Prevent spam/false reports on critical safety data |
| Monsoon mode | Seasonal banner + heightened alerts | 80% of Nepal road disasters happen June–Sept |
| Font | Google Fonts: Tiro Devanagari (Nepali) + Sora (English) | Legible, culturally appropriate, free |
| Default language | Detect browser language; default Nepali | Majority of users will be Nepali speakers |

---

## 8. MVP Scope (v1.0)

Build these first, in order:

1. **Map page** with hardcoded sample incidents (no backend yet) — validate the UI
2. **Incident feed** sidebar with filter pills
3. **Incident detail panel** (slide-in on pin click)
4. **Report form** (stores to database, no moderation yet)
5. **Backend API** — incidents CRUD, PostGIS for geo queries
6. **Route checker** — basic origin/destination status
7. **Alternative routes** — OpenRouteService integration
8. **SMS alerts** — Sparrow SMS integration
9. **Nepali language** — full i18n pass
10. **Monsoon alert banner** — date-triggered (June 1 – Sept 30)

---

## 9. Future Features (v2+)

- Mobile app (React Native) with GPS-aware alerts ("incident 5km ahead")
- Heatmap view: historical landslide frequency by road section
- Trucker/bus operator accounts with saved routes
- API access for third-party apps (tourism, logistics)
- ISRO satellite feed integration for automated landslide detection
- Chatbot in Nepali: "Is the road to Pokhara open today?"
- Integration with Nepal Police traffic data

---

## 10. Monetization

- Sponsored listings from trekking/tourism agencies
- Remittance and foreign employment service ads (highly targeted audience)
- Premium SMS alert packages for bus/truck operators
- API access for logistics companies (paid tier)
- Government partnership with DoR or NDRRMA for official data integration

---

*Document version: 1.0 — Generated for Codex build prompt*
*Last updated: 2025*
