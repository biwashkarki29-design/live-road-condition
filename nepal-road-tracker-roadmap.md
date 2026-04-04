# Nepal Road Watch Project Roadmap

## Vision
Build a real-time road condition tracking platform for Nepal that helps drivers, bus operators, truckers, and travelers avoid road disruptions and choose safer, faster routes.

## Phase 1: Discovery & MVP Planning
Duration: 1–2 weeks

- Validate core user needs: live incident visibility, route status, quick reporting
- Finalize data model and incident taxonomy
- Choose tech stack:
  - Frontend: Next.js 14 App Router, Tailwind CSS, Leaflet.js
  - Backend: Node.js/Express or Next.js API routes
  - Database: PostgreSQL + PostGIS
  - Caching: Redis
- Define MVP scope: map, incident feed, detail panel, report form, basic route checker
- Create initial mockups and page wireframes

## Phase 2: MVP Implementation
Duration: 3–5 weeks

1. Map page with sample incidents
   - Leaflet map with OpenStreetMap tiles
   - Color-coded pins for landslide, construction, accident, closure
   - Click pins to open incident details
   - Filter toggles for incident types
   - Auto-refresh every 2 minutes

2. Incident feed sidebar
   - Scrollable list sorted by severity + recency
   - Incident cards with type badge, section, delay, status, source
   - Filter pills for incident types

3. Incident detail panel
   - Slide-in panel on pin click
   - Show incident summary, status, delay, affected direction, alternative route

4. Report form
   - Incident type, location, description, photo upload, optional phone
   - Store reports in database
   - Basic moderation queue flagging

5. Backend API
   - `GET /api/incidents`
   - `GET /api/incidents/[id]`
   - `POST /api/report`
   - `POST /api/route-check`
   - Basic incident CRUD support

6. Route checker
   - Origin/destination input
   - Check if active incidents impact route
   - Return route status and estimated extra time

7. Language support
   - English + Nepali toggle in UI
   - Default based on browser language

## Phase 3: Data Integration & Reliability
Duration: 2–3 weeks

- Integrate real data sources:
  - DoR for construction/closures
  - NDRRMA for landslides/disaster alerts
  - DHM for weather data
  - OpenStreetMap for road geometry
- Add Redis caching for live incident reads
- Add PostGIS geo queries for highway lookups and route-impact checks
- Implement service worker caching for offline mode

## Phase 4: Alerts & Notifications
Duration: 1–2 weeks

- Monsoon alert banner (June–September)
- Push notifications for subscribed routes
- SMS alert subscription by highway
- Email digest daily summary
- Optional shortcode/SMS reporting flow (future integration)

## Phase 5: Highway Pages & UX Polish
Duration: 2–3 weeks

- Build highway-specific pages:
  - Prithvi, Arniko, BP, Siddhartha, Tribhuvan, Mahendra
- Show current incidents, closure history, road quality rating, travel time
- Improve desktop/mobile layouts
- Add bottom-sheet incident feed on mobile
- Add offline data timestamp and last updated indicator

## Phase 6: Launch Preparation
Duration: 1–2 weeks

- Finalize branding and copy
- QA and cross-browser testing
- Performance optimizations
- Prepare deployment:
  - Frontend to Vercel
  - Backend to Railway or Render
  - Storage to Cloudflare R2 or equivalent
- Configure monitoring and error tracking

## Phase 7: Post-Launch & v2 Planning
Duration: ongoing

- Add alternative route recommendations via OpenRouteService
- Enable official SMS alerts using Sparrow or Twilio
- Improve moderation workflows and incident verification
- Add historical heatmaps and road risk analytics
- Plan mobile app with GPS-aware warnings
- Explore ISRO satellite landslide detection integration
- Develop an API for third-party logistics and tourism apps

## Roadmap Milestones
- M1: MVP map + incident feed + report form
- M2: Backend API + route checker
- M3: Data integration + offline caching
- M4: Alerts/subscriptions + highway pages
- M5: Production launch
- M6: v2 analytics + mobile alerts

## Notes
- Keep early releases lightweight and test with real Nepal highway users.
- Prioritize high-value functionality: incident visibility, route disruption awareness, and fast reporting.
- Use open-source geospatial tools and local SMS capabilities for the Nepal context.
