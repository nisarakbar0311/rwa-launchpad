## RWA Launchpad (Frontend MVP)

Production-ready **frontend MVP** for an institutional “RWA Launchpad” (Real World Asset Launchpad) built with:

- Next.js App Router + TypeScript
- Tailwind CSS + shadcn/ui
- lucide-react icons
- recharts for charts
- Framer Motion for subtle animations

All data is **mock** (no backend).

## Getting Started

Before running any node command, use the requested Node version:

```bash
nvm use 20.18.0
npm run dev
```

Open `http://localhost:3000`.

## Routes

- `/`: Landing page (marketing)
- `/learn`: Education page
- `/launchpad`: Investor launchpad home (filters, tabs, asset cards)
- `/launchpad/[slug]`: Asset detail (tabs, documents, timeline, charts, investment panel + confirmation modal)
- `/portfolio`: Portfolio dashboard (charts + holdings + transactions)
- `/kyc`: Investor KYC / compliance flow (multi-step)
- `/issuer`: Issuer dashboard (sidebar shell)
- `/issuer/submit`: Submit asset wizard (multi-step)
- `/admin`: Admin / operations overview

## Build

```bash
nvm use 20.18.0
npm run build
npm run start
```
