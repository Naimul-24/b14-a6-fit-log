# FitLog — Workout Library

A responsive workout library and daily training planner built for the B14-A6 assignment. Browse the assignment API's exercise collection, view a workout's details, add up to five lifts to today's plan, and save workouts for later.

## Tech stack

- Next.js 15 App Router and React 19
- TypeScript
- Tailwind CSS 3 and responsive custom CSS
- Lucide React icons
- FitLog REST API (primary + documented alternative)
- Browser localStorage for plan, saved workouts, and completion state

## Assignment API integration

The app fetches live data from the API endpoints documented in the supplied assignment README:

| Purpose | Endpoint |
|---|---|
| All workouts (primary) | `https://api.abcz.workers.dev/api/fitlog` |
| One workout (primary) | `https://api.abcz.workers.dev/api/fitlog/:id` |
| All workouts (alternative) | `https://api.api-store.workers.dev/api/fitlog` |
| One workout (alternative) | `https://api.api-store.workers.dev/api/fitlog/:id` |

The primary API is attempted first. If it fails or returns an unusable response, the documented alternative is attempted. Detail pages call the single-workout endpoint first. A bundled 12-item fallback is used only when both APIs are unavailable, so the UI remains usable during an API outage. Responses are normalized in `src/lib/workouts.ts` to handle common API field names and response envelopes.

You can override the endpoints using `.env.local`; start from `.env.example`.

## Features

1. Responsive library showing all workouts returned by the API, with search and Duration / Calories / Rating sorting.
2. Dedicated workout detail routes with equipment, difficulty, sets, reps, duration, calories, rating, instructions, and actions.
3. Today's Plan with a maximum of five lifts and live exercise, minutes, and calorie metrics.
4. Saved workouts tab with direct URL support (`/my-plan?tab=saved`).
5. Mark as Done, remove, toast notifications, and versioned localStorage persistence.
6. Loading states, custom 404 page, and refresh-safe App Router routes.

## Project structure

```text
fitlog/
├── public/                 # Logo and hero banner
├── src/
│   ├── app/                 # App Router pages, layout, loading, 404, styles
│   ├── components/          # Layout, workout, and plan components
│   ├── context/             # Plan and saved state provider
│   ├── lib/                 # API client, response normalization, fallback
│   └── types/               # Shared TypeScript types
├── design-reference/       # Supplied Figma and Penpot references
├── .env.example
└── README.md
```

## Run locally

Requires Node.js 20.9+ (Node.js 22 LTS recommended).

```bash
npm install
cp .env.example .env.local   # optional; defaults are already configured
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). On Windows PowerShell, use `Copy-Item .env.example .env.local` instead of `cp`.

## Verify before submission

```bash
npm run typecheck
npm run build
npm start
```

Manually verify add-to-plan (including the five-lift cap), save, mark done, remove, refresh persistence, search, sorting, mobile layout, and direct refresh of `/workout/:id` and `/my-plan?tab=saved`.

## Git submission

The assignment asks for at least eight meaningful commits. After extracting this ZIP, check `git log --oneline`; if you start a new repository, create eight meaningful commits as you implement and verify the features. Then push the repository to your GitHub account and connect it to Vercel.

## Deployment

Import the repository into Vercel as a Next.js project. Keep the default build command (`npm run build`) and add the two API environment variables only if you want to override the defaults.
