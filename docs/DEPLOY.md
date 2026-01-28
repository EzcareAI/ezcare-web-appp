# Deployment Checklist (Staging & Production)

## 1. Environment Variables
Ensure these variables are set in Vercel (Project Settings > Environment Variables):

### Required
- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase Anon Key
- `OPENAI_API_KEY`: For Chat and Meal Scan features
- `NEXT_PUBLIC_APP_URL`: `https://ezcare-staging.vercel.app` (Staging) or `https://ezcare.ai` (Prod)
- `CRON_SECRET`: (Optional) Secure string for protecting cron jobs

### Optional
- `NEXT_PUBLIC_POSTHOG_API_KEY`: For analytics
- `STRIPE_SECRET_KEY`: For payments
- `STRIPE_WEBHOOK_SECRET`: For payment events

## 2. Build & Lint
- [ ] Run `npm run lint` locally to catch issues.
- [ ] Run `npm run build` locally to ensure no build errors.

## 3. Database (Supabase)
- [ ] Ensure `profiles`, `subscriptions`, `meal_logs`, `check_ins` tables exist.
- [ ] Verify RLS policies are enabled (Users can only access their own data).
- [ ] Run `supabase/migrations/001_rls_policies.sql` if not applied.
- [ ] **CRITICAL**: Run `supabase/migrations/002_storage_and_functions.sql` to enable Meal Image uploads and Weekly Score jobs.

## 4. Staging Verification (Vercel Preview)
- [ ] Deploy to a Preview URL (via Pull Request or manual deploy).
- [ ] Test Authentication (Sign Up / Sign In).
- [ ] Test Onboarding Flow.
- [ ] Test Paywall (Start Trial).
- [ ] Test Chat (`/chat`) -> Must respond.
- [ ] Test Meal Scan (`/meal-logs/scan`) -> Must upload and analyze.
- [ ] Test Fallback Paywall -> Close paywall or wait 5 mins, verify offer.

## 5. Production Release
- [ ] Promote Staging to Production (Merge to main).
- [ ] Verify core flows (Auth, Payments, AI) in Production.
- [ ] Monitor Vercel Logs for 500 errors.

## 6. Smoke Test (Post-Deploy)
- [ ] Sign up as new user -> complete onboarding -> start trial.
- [ ] Log a meal.
- [ ] Chat with EZBuddy.
- [ ] Check Settings -> Profile updates.
