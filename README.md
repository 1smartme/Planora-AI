# Planora AI Dashboard

India's AI-powered travel decision platform — a Next.js dashboard for planning trips, tracking budgets, and getting smart travel recommendations.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **UI:** React 19, Tailwind CSS 4, shadcn/ui (Base UI)
- **Charts:** Recharts
- **Package manager:** pnpm

## Project Structure

```
planora-ai/
├── app/                    # Next.js App Router pages & layouts
│   ├── layout.tsx          # Root layout, fonts, metadata
│   ├── page.tsx            # Dashboard home page
│   └── globals.css         # Global styles & theme tokens
├── components/
│   ├── dashboard/          # Dashboard-specific UI components
│   │   ├── sidebar.tsx
│   │   ├── topbar.tsx
│   │   ├── stat-cards.tsx
│   │   ├── analytics-chart.tsx
│   │   ├── weather-widget.tsx
│   │   ├── budget-tracker.tsx
│   │   ├── ai-recommendations.tsx
│   │   └── upcoming-trips.tsx
│   └── ui/                 # Reusable UI primitives (shadcn)
│       └── button.tsx
├── lib/
│   ├── data.ts             # Mock data & types
│   └── utils.ts            # Shared utilities (cn, etc.)
├── public/                 # Static assets (images, icons)
│   ├── india/              # Destination images
│   └── trips/              # Trip card images
├── components.json         # shadcn/ui configuration
├── next.config.mjs
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

## Prerequisites

- **Node.js** 18.18 or later (20+ recommended)
- **pnpm** — install with `npm install -g pnpm`

## Getting Started

### 1. Install dependencies

```bash
cd d:\AI_projects\planora-ai
pnpm install
```

### 2. Run the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
pnpm build
pnpm start
```

Production server runs at [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command       | Description                          |
|---------------|--------------------------------------|
| `pnpm dev`    | Start dev server with hot reload     |
| `pnpm build`  | Create optimized production build    |
| `pnpm start`  | Serve the production build           |
| `pnpm lint`   | Run ESLint (if configured)           |

## Using npm or yarn instead

If you prefer npm:

```bash
npm install
npm run dev
```

If you prefer yarn:

```bash
yarn install
yarn dev
```

## Environment Variables

No environment variables are required for local development. For production analytics, Vercel Analytics is included and activates automatically when `NODE_ENV=production`.

## License

Private project.
