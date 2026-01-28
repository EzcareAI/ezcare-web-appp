# EZCare AI - Deploy Readiness Checklist

## 🔐 Environment Variables

### Required for all environments:

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | `https://gtpzdmiifxxybijejhhv.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | `eyJhbGciOiJIUzI1NiIs...` |
| `NEXT_PUBLIC_APP_URL` | Your app's public URL | `http://localhost:3000` (local) or `https://ezcare.ai` (prod) |

### Optional (for full production):

| Variable | Description | Where to get it |
|----------|-------------|-----------------|
| `STRIPE_SECRET_KEY` | Stripe secret key | [Stripe Dashboard](https://dashboard.stripe.com/apikeys) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe public key | Same as above |
| `STRIPE_WEBHOOK_SECRET` | Webhook signing secret | Stripe Dashboard > Webhooks |
| `STRIPE_MONTHLY_PRICE_ID` | Monthly plan Price ID | Create in Stripe Products |
| `STRIPE_YEARLY_PRICE_ID` | Yearly plan Price ID | Create in Stripe Products |
| `STRIPE_FALLBACK_YEARLY_PRICE_ID` | Fallback yearly Price ID | Create in Stripe Products |
| `NEXT_PUBLIC_POSTHOG_API_KEY` | PostHog analytics key | [PostHog](https://app.posthog.com) |

---

## 🗄️ Database Setup

### 1. Run RLS Migrations

Execute in Supabase SQL Editor:
```bash
# File: supabase/migrations/001_rls_policies.sql
```

This enables Row Level Security on:
- `profiles`
- `subscriptions`
- `notification_settings`
- `meal_logs`
- `check_ins`
- `healing_scores`
- `onboarding_answers`

### 2. Verify Tables Exist

Ensure these tables exist with the correct schema (reference: `src/lib/supabase/types.ts`):
- `profiles` - user profile data
- `subscriptions` - subscription/entitlement data
- `notification_settings` - morning/evening reminder times
- `meal_logs` - food tracking
- `check_ins` - daily check-ins
- `healing_scores` - computed health scores
- `onboarding_answers` - quiz responses

---

## 🚀 Vercel Deployment

### Staging Environment

1. **Create Vercel Project**
   ```bash
   vercel link
   ```

2. **Set Environment Variables**
   ```bash
   vercel env add NEXT_PUBLIC_SUPABASE_URL
   vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
   vercel env add NEXT_PUBLIC_APP_URL  # Set to your Vercel preview URL
   ```

3. **Deploy to Preview**
   ```bash
   vercel
   ```

### Production Environment

1. **Set Production Env Vars**
   ```bash
   vercel env add NEXT_PUBLIC_SUPABASE_URL --environment production
   vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY --environment production
   vercel env add NEXT_PUBLIC_APP_URL --environment production  # https://ezcare.ai
   ```

2. **Add Stripe (if using)**
   ```bash
   vercel env add STRIPE_SECRET_KEY --environment production
   vercel env add STRIPE_WEBHOOK_SECRET --environment production
   ```

3. **Deploy to Production**
   ```bash
   vercel --prod
   ```

---

## ✅ Pre-Deploy Checklist

### Code
- [ ] All TypeScript errors resolved (`npm run build`)
- [ ] No console.log statements in production code
- [ ] Error boundaries in place for critical routes

### Auth
- [ ] Middleware protecting `/app`, `/settings`, `/chat`, `/progress`, `/meal-logs`, `/check-in` routes
- [ ] Sign-out redirects to `/sign-in`
- [ ] Session refresh working

### Subscriptions
- [ ] Trial start creates subscription in Supabase
- [ ] `isSubscriptionActive()` correctly checks status
- [ ] Paywall redirects paid users to `/app`

### Features
- [ ] Meal logs CRUD working (create, read, delete)
- [ ] Settings page saves profile and notifications
- [ ] Notification times stored in user's timezone

### RLS
- [ ] All user data tables have RLS enabled
- [ ] Users can only access their own data
- [ ] Test with different user accounts

---

## 🧪 Testing Locally

```bash
# Install dependencies
npm install

# Create .env.local from example
cp .env.example .env.local

# Start dev server
npm run dev

# Build for production (validates no errors)
npm run build
```

### Test Flows

1. **Auth Flow**: Sign up → Onboarding → Paywall → App
2. **Subscription Flow**: Select plan → Start trial → Access premium
3. **Settings Flow**: Edit profile → Save → Verify persisted
4. **Meal Log Flow**: Create → View → Delete

---

## 🔧 Stripe Setup (When Ready for Payments)

### 1. Create Products in Stripe

| Product | Price | Billing |
|---------|-------|---------|
| Monthly | $10.99 | Recurring/month |
| Yearly | $39.99 | Recurring/year |
| Fallback Yearly | $29.99 | Recurring/year |

### 2. Add Webhook Endpoint

In Stripe Dashboard > Webhooks:
- Endpoint: `https://your-domain.com/api/webhooks/stripe`
- Events: 
  - `checkout.session.completed`
  - `customer.subscription.updated`
  - `customer.subscription.deleted`
  - `invoice.payment_succeeded`
  - `invoice.payment_failed`

### 3. Update Subscription API

Current implementation uses trial-only (no Stripe). When ready:
1. Add `stripe` package: `npm install stripe`
2. Create `/api/checkout/route.ts` for Stripe Checkout
3. Create `/api/webhooks/stripe/route.ts` for webhook handling
4. Update subscription status from webhook events

---

## 📊 Monitoring

### Recommended Services
- **Vercel Analytics**: Built-in page views, Web Vitals
- **PostHog**: Product analytics, feature flags
- **Sentry**: Error tracking (optional)

### Key Metrics to Track
- Trial start rate
- Trial → Paid conversion
- Daily active users
- Feature usage (meal logs, check-ins, chat)

---

## 🆘 Troubleshooting

### "Unauthorized" errors
- Check Supabase anon key is correct
- Verify RLS policies are applied
- Check middleware is not blocking auth routes

### Subscription not updating
- Verify `subscriptions` table has `user_id` unique constraint
- Check upsert is using correct `onConflict` field

### Middleware redirect loops
- Ensure `/sign-in`, `/sign-up`, `/auth/callback` are in PUBLIC_ROUTES
- Check cookies are being set correctly
