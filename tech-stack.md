# Jay's Fitness Tech Stack & Architecture

To ensure a production-ready, scalable, and high-performance brand presence, the following stack is recommended:

## 1. Core Frontend
- **Framework:** Next.js 14 (App Router)
- **Styling:** Vanilla CSS / CSS Modules (for maximum aesthetic control)
- **Animations:** Framer Motion (Scroll reveal, 3D transformations) + GSAP (for complex timelines)
- **Icons:** Lucide React (Clean, minimalist stroke icons)

## 2. Infrastructure & Backend
- **Database & Auth:** [Supabase](https://supabase.com)
  - PostgreSQL for client data and assessment results.
  - Supabase Auth for the future membership dashboard.
- **Hosting:** [Vercel](https://vercel.com)
  - Global Edge Network ensures <100ms load times worldwide.
- **Serverless Logic:** Supabase Edge Functions (Deno) or Next.js API Routes.

## 3. Business Operations
- **Payments:** [Stripe](https://stripe.com)
  - Stripe Checkout for one-time programs.
  - Stripe Billing for recurring 1-on-1 coaching.
- **Email Automation:** [Resend](https://resend.com) + [Loops.so](https://loops.so)
  - Trigger personalized "Roadmap" emails immediately after assessment.
  - Behavioral drip campaigns for lead nurturing.
- **CRM:** [Airtable](https://airtable.com) or Loops
  - Track client progress, onboarding status, and check-in history.

## 4. AI & Personalization
- **AI Engine:** Gemini 1.5 Flash (via API)
  - Analyzes Assessment data to generate specific macro and training recommendations.
  - Scalable for a future "AI Coaching Assistant" feature.

## 5. Performance Metrics
- **Analytics:** PostHog (Heatmaps & Session recording to optimize conversion).
- **SEO:** Metadata API in Next.js with automated OG image generation.
