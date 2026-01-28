# EZCare AI — Onboarding Contract (Web MVP v1)

**Purpose:** Single source of truth for onboarding data (UX ↔ DB ↔ AI).  
**Scope:** Screens 0–20 per MVP spec.

---

## Global Rules (from MVP spec)

- One screen = one purpose
- One question per screen
- Mobile-first
- Fast transitions
- Percentage-based progress bar
- No dead ends
- **No medical claims**
- **NO SKIP:** Stress Level, Current Symptoms

---

## Data Contract Table

> Column meaning:
> - **Route slug**: URL path on web
> - **Input type**: none / CTA / single / multi / scale / date / numeric / text
> - **Required**: yes/no (NO SKIP means mandatory + no skip button)
> - **Data key**: field name used consistently in FE + Supabase + AI

| # | Route slug | Screen name | Input type | Options / format | Required | Data key | Notes |
|---|------------|-------------|------------|------------------|----------|----------|------|
| 0 | /onboarding/splash | Splash | none | auto ~3s | yes | - | brand anchoring |
| 1 | /onboarding/welcome | Welcome | CTA | continue / sign-in link | yes | - | tone & trust |
| 2 | /onboarding/gender | Gender | single | male/female/(other?) | yes | gender | biological context |
| 3 | /onboarding/birthdate | Birthdate | date | date picker | yes | birthdate | age calc |
| 4 | /onboarding/height-weight | Height & Weight | numeric | cm + kg | yes | height_cm, weight_kg | baseline physical |
| 5 | /onboarding/activity | Activity Level | single | sedentary→athlete | yes | activity_level | workouts/week |
| 6 | /onboarding/dopamine-1 | Dopamine #1 | none | progression graph | yes | - | motivation |
| 7 | /onboarding/sleep | Sleep Quality | scale | 1–5 | yes | sleep_quality | health pillar |
| 8 | /onboarding/stress | Stress Level | scale | 1–5 | **yes (NO SKIP)** | stress_level | no skip allowed |
| 9 | /onboarding/symptoms | Current Symptoms | multi | symptom list | **yes (NO SKIP)** | symptoms | store as array |
| 10 | /onboarding/dopamine-2 | Dopamine #2 | none | % highlights | yes | - | reinforcement |
| 11 | /onboarding/main-goal | Main Health Goal | single | energy/sleep/stress/weight/longevity | yes | main_goal | personalization |
| 12 | /onboarding/priority-goal | Priority Goal | single | choose top priority | yes | priority_goal | focus |
| 13 | /onboarding/blockers | What’s Blocking You | single | time/motivation/stress/confusion/inconsistency | yes | blocker | friction |
| 14 | /onboarding/diet | Diet Type | single | balanced/plant-based/high-protein/low-carb/other | yes | diet_type | nutrition context |
| 15 | /onboarding/dopamine-3 | Dopamine #3 | none | potential graph | yes | - | final push |
| 16 | /onboarding/preparing | Preparing Your Plan | none | loading | yes | - | perceived intelligence |
| 17 | /onboarding/enable-guidance | Enable Daily Guidance | CTA | info + continue | yes | daily_guidance_opt_in | boolean |
| 18 | /onboarding/referral | Referral Code | text | optional | no | referral_code | growth hook |
| 19 | /onboarding/plan-loading | Healing Plan Loading | none | 0–100% | yes | - | anticipation |
| 20 | /onboarding/summary | Personalized Summary | none (view) | show summary + blur premium | yes | - | onboarding ends |
