# Project Overview: HabitFlow (javzaa_habit)

HabitFlow is a mindful, full-stack habit tracking application with a "Tactile Naturalist" aesthetic. It prioritizes a grounded, organic user experience using earthy tones, soft typography, and smooth micro-interactions.

## Tech Stack
- **Framework:** Next.js 16.2.6 (App Router)
- **Library:** React 19.2.4
- **Styling:** Tailwind CSS 4.0.0 (Custom Theme)
- **Database:** Neon (Serverless Postgres)
- **ORM:** Drizzle ORM (Relational Mode) - *Note: We do NOT use Prisma; we prefer Drizzle for its lightweight serverless performance.*
- **Animations:** Framer Motion
- **Charts:** Recharts
- **Fonts:** Fraunces (Headings), Satoshi/Geist (Body)

## Architecture
- **App Router:** Fully implemented using Next.js 16 conventions.
- **Relational DB:** Schema defined in `lib/schema.ts` with explicit `relations` for habits, logs, categories, and redemptions.
- **Auth:** PIN-based login via Web Crypto API (HMAC-SHA256 session tokens, no deps).
- **PWA:** Service worker and manifest configured for a "native-feel" installable mobile experience.
- **Dynamic Rendering:** Pages requiring DB access are marked `force-dynamic` to support build-time stability.

## Core Features
- **Authentication:** PIN-based login page (`/login`) using `ADMIN_PIN` env var. Session tokens signed with Web Crypto HMAC-SHA256. Protected by `proxy.ts` (Next.js 16 middleware).
- **Dashboard:** Progress ring, today's habits list, today's notes section. Staggered entrance animations.
- **Habit Management:** Create new habits with custom emojis, colors, and reminders.
- **Habit Details:** Streak tracking, 30-day history grid (calendar), and daily journaling/notes.
- **Store:** Reward redemption system with point tracking.
- **Reflections:** Searchable notes page.
- **Admin:** PIN-protected controls (PIN set via `ADMIN_PIN` env). Logout button.
- **Notifications:** Web Push support for mindful reminders.

## Building and Running
| Task | Command |
| :--- | :--- |
| **Development** | `npm run dev` |
| **Build** | `npm run build` |
| **Database Sync** | `npm run db:push` |
| **Lint** | `npm run lint` |

## UI/UX Improvements (May 2026)
- **Dark/Light Theme:** Custom `ThemeProvider` (no deps) with toggle button. Persists to localStorage.
- **Page Transitions:** `AnimatePresence` with pathname-keyed fade/slide between pages.
- **TactileCard:** Hover lift + tap feedback via spring animations.
- **Staggered Lists:** `AnimatedList` component for cascading entrance animations.
- **Check-in Particle Burst:** Radial particle burst + ring wave on habit completion.
- **Habit Card Stríkethrough:** Fixed `scaleX`-animated line through completed habit names.
- **Completion Glow:** Sage-green border glow on completed habits.
- **Reminder Warnings:** Red (very-close), yellow (near), orange (passed) glow + badge on habit cards.
- **Progress Ring:** Staggered scale/fade entrance + smooth stroke animation.

## Development Conventions
- **Next.js 16 Async Params:** Always `await` the `params` object in Page and Route Handlers before accessing properties.
- **Database:** We use **Drizzle ORM**. The primary connection variable is `DATABASE_URL`. Other Vercel/Prisma variables in `.env` are currently ignored.
- **Habit History:** The history grid shows the last 28 days of completion.
- **Notes:** Users can leave reflections for each habit, which are displayed chronologically.
- **Drizzle Relations:** When adding tables, ensure relations are defined to support `db.query` syntax.
- **Tactile UI:** Follow the "Tactile Naturalist" direction:
  - Use `TactileCard` for consistent card styling.
  - Apply `whileTap` scale animations for mobile-first feel.
  - Maintain the Forest (#2D4739) and Sand (#F4F1EA) contrast.
- **API Responses:** Use `NextResponse` and ensure consistent error handling for server-side actions.

## Key Files
- `lib/schema.ts`: Single source of truth for the database structure and relations.
- `app/globals.css`: Tailwind 4 theme definitions and tactile visual layers.
- `lib/db.ts`: Neon serverless database client (lazy-initialized for build safety).
- `lib/theme.tsx`: Custom ThemeProvider + useTheme hook (replaces next-themes).
- `lib/auth.ts`: Web Crypto HMAC-SHA256 session token create/verify helpers.
- `proxy.ts`: Next.js 16 proxy (auth guard, redirects to `/login`).
- `app/login/page.tsx`: PIN-based login screen.
- `app/api/auth/login/route.ts`: Login API (validates against `ADMIN_PIN`).
- `app/api/auth/logout/route.ts`: Clears session cookie.
- `README.md`: Setup instructions and environment variable documentation.
- `plans/habit-tracker-implementation.md`: The original blueprint for the current state.
