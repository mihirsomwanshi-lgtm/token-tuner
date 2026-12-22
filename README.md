# TokenTuner — LLM Cost Optimizer

TokenTuner is a web application that helps users estimate monthly spending on large language model (LLM) workloads and explore potential cost-saving opportunities.

Users can enter workload details, compare model pricing, estimate savings from prompt caching and batch processing, and save or share their reports.

## Features

- Add and analyze multiple LLM workloads.
- Estimate monthly input and output token costs.
- Compare model pricing across seven providers.
- Explore potential savings from model selection, prompt caching, and batch processing.
- Display estimated monthly and annual savings.
- Save reports using Supabase.
- Share reports through public links.
- Send report links by email using Resend.
- Validate structured workload information using Zod.
- Preserve workload form data locally in the browser.
- Optimize prompts using the rule-based Prompt Optimizer.
- Enforce a persistent $5 USD daily budget for AI workload extraction using Supabase.
- Fall back to manual workload entry when AI credits are unavailable or the daily budget is exhausted.

AI-powered workload intake is optional and requires a valid OpenAI API key and available API credits. The application implements a persistent $5 USD daily budget using Supabase database reservations and usage settlement. Manual workload entry remains available when AI services are unavailable or the budget is exhausted.

The AI intake implementation has not yet been verified through a successful live OpenAI request. The Prompt Optimizer currently uses deterministic text-cleaning rules rather than AI-powered semantic optimization.

## Technology Stack

- Next.js with App Router
- TypeScript
- React
- Tailwind CSS
- Supabase
- Resend
- OpenAI API for optional workload intake
- Zod for validation
- Vitest for automated tests
- Recharts for charts

## Requirements

Install the following before running the project:

- Node.js 22 or a compatible supported version
- npm
- Git

## Installation

Clone the repository:

```bash
git clone https://github.com/mihirsomwanshi-lgtm/token-tuner.git
cd token-tuner
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a file named `.env.local` in the project root.

Add the following variables using your own service credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
RESEND_API_KEY=
OPENAI_API_KEY=
```

The Supabase secret key must only be used on the server. Never expose secret keys in frontend code or commit `.env.local` to GitHub.

OpenAI API access is optional for manual workload analysis. AI intake requires a valid API key and available API credits.

## Run Locally

The Prompt Optimizer is available at:

http://localhost:3000/optimizer

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

The analyzer is available at:

http://localhost:3000/analyzer

## Testing and Quality Checks

Run the automated test suite:

```bash
npm test
```

Run TypeScript checks:

```bash
npm run type-check
```

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## Project Documentation

Additional project documentation is available in the repository:

- `ARCHITECTURE.md` — application architecture.
- `BUILD_LOG.md` — development progress.
- `MODEL_TIERS.md` — model comparison assumptions.
- `PRICING_SOURCES.md` — pricing references.
- `PROMPTS.md` — AI intake prompt documentation.
- `TESTS.md` — testing documentation.
- `RETRO.md` — project retrospective.
- `GTM.md` — go-to-market strategy.
- `UNIT_ECONOMICS.md` — unit economics.
- `CUSTOMER_CONVERSATIONS.md` — customer interview notes.
- `LANDING_COPY.md` — landing page copy.
- `METRICS.md` — product metrics.

## Deployment

TokenTuner is deployed on Vercel:

https://token-tuner-uvjs.vercel.app/

Configure the required environment variables in the hosting platform before deployment. Do not upload `.env.local` or commit API secrets.

For more information, see the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## Important Notes

TokenTuner provides estimates based on its configured model pricing and optimization assumptions. Actual costs may differ depending on provider pricing, usage patterns, caching eligibility, batch availability, and model performance.

Model recommendations should be evaluated against workload quality requirements before being used in production.

## Key Technical Decisions

1. **Next.js App Router:** Chosen to keep frontend pages and backend API routes in one application.
2. **Supabase:** Used for storing reports and enabling shareable public report links without building a custom database backend.
3. **Deterministic cost calculations:** Cost estimates use application code rather than an LLM to keep calculations consistent and testable.
4. **Optional AI intake:** Manual workload entry remains available when the OpenAI API is unavailable or has insufficient credits.
5. **Local storage:** Used to preserve workload inputs in the browser, reducing the need for users to re-enter information.

## Demo Video

Watch the TokenTuner walkthrough:

https://youtu.be/AIFOYg9BxVg

## Screenshots

### Homepage

![TokenTuner Homepage](screenshots/homepage.png)

### Workload Analyzer

![TokenTuner Analyzer](screenshots/analyzer.png)

### Optimization Results

![TokenTuner Results](screenshots/results.png)

## Lighthouse Mobile Audit

Lighthouse mobile audits were conducted on the deployed TokenTuner application using Google Chrome DevTools.

### Homepage

| Category | Score |
|---|---:|
| Performance | 100 |
| Accessibility | 95 |
| Best Practices | 100 |
| SEO | 100 |

**Performance metrics:**

| Metric | Result |
|---|---:|
| First Contentful Paint | 0.3 s |
| Largest Contentful Paint | 0.3 s |
| Total Blocking Time | 0 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 0.3 s |

### Analyzer Page

| Category | Score |
|---|---:|
| Performance | 99 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

**Performance metrics:**

| Metric | Result |
|---|---:|
| First Contentful Paint | 1.3 s |
| Largest Contentful Paint | 1.3 s |
| Total Blocking Time | 140 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 1.5 s |

The audits were performed in mobile mode. Results represent the tested deployment and may vary across devices, network conditions, and subsequent deployments.
