# HabitFlow (Tactile Naturalist)

A mindful, full-stack habit tracking web app with a calm, organic aesthetic.

## 🚀 Stack
- **Frontend:** Next.js 14+ (App Router), Framer Motion, Recharts
- **Backend:** Next.js API Routes (Route Handlers)
- **Database:** Neon (Vercel Postgres)
- **ORM:** Drizzle ORM
- **Aesthetic:** "Tactile Naturalist" (Sage, Forest, Sand, Terracotta)

## 🛠️ Setup Instructions

1. **Clone and Install:**
   ```bash
   npm install
   ```

2. **Database Setup:**
   - Create a project on [Neon.tech](https://neon.tech).
   - Copy your `DATABASE_URL`.

3. **Environment Variables:**
   Create a `.env.local` file:
   ```env
   DATABASE_URL=postgres://...
   ADMIN_PIN=1234
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Initialize Database:**
   ```bash
   npx drizzle-kit push
   ```

5. **Run Locally:**
   ```bash
   npm run dev
   ```

## ✨ Features
- **Mindful Design:** Earthy tones, organic shapes, and grain textures.
- **Habit Tracking:** Daily check-ins with satisfying animations.
- **Reward Store:** Earn points for completions and redeem them for rewards.
- **Detailed Stats:** Progress charts and streak tracking.
- **PWA Ready:** Installable on mobile with a native feel.
- **Notifications:** Gentle reminders to keep the flow.

## 📂 Architecture
- `app/`: Next.js App Router routes and API handlers.
- `components/`: Reusable UI components (HabitCard, ProgressRing, etc.).
- `lib/`: Database schema, client, and utility functions.
- `public/`: PWA assets and service worker.
