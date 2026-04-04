# Nepal Road Watch

Nepal Road Watch is a modern Next.js web application for tracking road conditions across Nepal. It features a live incident map, incident feed, route checking, highway subscription alerts, and a reporting interface.

## Features

- Live road incident map with markers and incident popups
- Incident feed listing active road events
- Route impact checker for origin/destination planning
- Highway detail pages and major highway navigation
- Alert subscription page for highway notifications
- Responsive UI with a clean light blue gradient theme
- English and Nepali language support
- Emergency hotline footer with click-to-call link

## Local development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Open the app in your browser:
   ```bash
   http://localhost:3000
   ```

## Project structure

- `app/` — App Router pages, layouts, and global styles
- `components/` — Reusable UI components like map, incident feed, and route checker
- `lib/` — Shared types and sample incident data
- `app/api/` — API routes for incidents, route checking, reporting, and alerts

## Available pages

- `/` — Home page with live map, filters, incident summary, and route checker
- `/highway` — Highway overview page
- `/highway/[slug]` — Detailed highway pages
- `/incident/[id]` — Incident detail pages
- `/report` — Report an incident form
- `/alerts` — Highway alert subscription page

## Notes

- The app currently uses in-memory sample data and mock API responses.
- The hotline in the footer is set to `+977 100` and opens the phone dialer on supported devices.
- Build and deployment use Next.js 14 with Tailwind CSS and React Leaflet.

## Build

```bash
npm run build
```

## Start production server

```bash
npm run start
```

## GitHub

Make sure your local repository is connected to a GitHub remote before pushing updates.
