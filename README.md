# Benthunt — Train Your Aptitude. Hunt Your Score.

A gamified placement aptitude practice platform built with **React, Vite, React Router, Lucide React, Recharts, and Supabase** (Authentication + Postgres with Row Level Security + safe LocalStorage compatibility).

## Core Features

- **Authentication & Route Protection**:
  - Email/password **Login** (with Show/Hide password, Remember Me session persistence, and Forgot Password link)
  - **Registration** (Full Name, Email, Password + Confirm Password with live validation)
  - **Password Recovery** (`/forgot-password` and `/reset-password` recovery callback)
  - Protected application routes (unauthenticated visitors are redirected to `/login`)
- **Per-User Cloud Progress & RLS**:
  - Stores XP, level, coins, daily streak, quiz history, topic stats, unlocked achievements, purchased themes/badges, profile info, and settings in Supabase (`profiles`, `user_progress`, `quiz_history`) protected by strict Row Level Security (`auth.uid()`).
- **Safe Existing LocalStorage Migration**:
  - Automatically migrates legacy pre-auth `benthunt_state_v1` progress into a fresh authenticated cloud account without duplicating XP, coins, or achievements.
  - Prompts with a confirmation modal (**Smart Merge**, **Keep Cloud Only**, or **Replace Cloud with Local**) if both cloud and local saves contain progress.
- **Aptitude Engine & Game Modes**:
  - **108 original questions** across **18 topics** (11 Quantitative Aptitude + 7 Logical Reasoning)
  - **Daily Quest**, **Practice Mode**, **Survival Mode**, and **Boss Battle**
  - 3-lives system, countdown timer, streaks, 6-tier ranks (`Rookie` → `Placement Beast`), 10 achievements, and Coins Rewards Armory.

---

## Supabase Setup Instructions

### 1. Create a Supabase Project
1. Go to [https://supabase.com](https://supabase.com) and create a new project.
2. In your Supabase Dashboard, open **Project Settings → API** and copy:
   - **Project URL** (`VITE_SUPABASE_URL`)
   - **anon / public key** (`VITE_SUPABASE_ANON_KEY`)

### 2. Configure Environment Variables
1. Copy `.env.example` to `.env` in the project root:
   ```bash
   cp .env.example .env
   ```
2. Fill in your credentials in `.env`:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```
> Never commit `.env` or hardcode API keys in source files.

### 3. Run the Database Schema & RLS Policies
1. In your Supabase Dashboard, open **SQL Editor → New Query**.
2. Paste the contents of [`supabase/schema.sql`](supabase/schema.sql) and click **Run**.
3. This creates:
   - `public.profiles`
   - `public.user_progress`
   - `public.quiz_history` (with `unique (user_id, client_run_id)` to prevent duplicate quiz runs)
   - Strict **Row Level Security (RLS)** policies so users can only view and modify their own rows
   - The `handle_new_user()` trigger to initialize profile and progress rows on signup.

### 4. Configure Auth URLs (for Email Verification & Password Recovery)
1. In Supabase Dashboard, go to **Authentication → URL Configuration**.
2. Set **Site URL** to `http://localhost:5173` (or your deployed domain).
3. Add `http://localhost:5173/reset-password` to **Redirect URLs**.
4. *(Optional for instant local testing)*: Under **Authentication → Providers → Email**, toggle **Confirm email** off if you want newly registered accounts to sign in immediately without email verification.

---

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
