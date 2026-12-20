# TokenTuner — System Architecture

## 1. Overview

TokenTuner is a web application that helps developers estimate and optimize monthly spending on Large Language Models (LLMs).

Users enter workload information, calculate estimated costs, explore optimization opportunities, save reports, and share reports through public links.

## 2. Technology Stack

- **Frontend:** Next.js, React, TypeScript and Tailwind CSS.
- **Validation:** Zod.
- **Database:** Supabase PostgreSQL.
- **AI extraction:** OpenAI API.
- **Email delivery:** Resend.
- **Charts:** Recharts.
- **Testing:** Vitest.
- **UI components:** shadcn/ui and Lucide icons.

## 3. Application Structure

```text
token-tuner/
├── src/
│   ├── app/
│   │   ├── analyzer/
│   │   ├── api/
│   │   │   ├── intake/
│   │   │   ├── reports/
│   │   │   └── send-email/
│   │   ├── report/
│   │   │   └── [shareId]/
│   │   └── page.tsx
│   └── lib/
│       ├── cost-engine.ts
│       ├── model-pricing.ts
│       ├── optimization-levers.ts
│       ├── optimizer.ts
│       ├── intake-schema.ts
│       ├── rate-limit.ts
│       ├── supabase.ts
│       └── supabase-admin.ts
├── .github/
│   └── workflows/
│       └── ci.yml
├── PROMPTS.md
├── MODEL_TIERS.md
├── PRICING_SOURCES.md
├── TESTS.md
└── ARCHITECTURE.md
```

## 4. Main Data Flow

1. A visitor opens TokenTuner.
2. The visitor enters one or more LLM workloads.
3. Workload information is validated using Zod.
4. Optional AI intake extracts structured information from plain-English descriptions.
5. The deterministic cost engine calculates monthly costs.
6. The optimizer evaluates model switching, caching, and batch-processing opportunities.
7. Results and estimated savings are displayed in the analyzer.
8. Users can save reports through the reports API, which stores report information in Supabase.
9. Each saved report receives a shareable public identifier.
10. Visitors can open a public report page using its sharing link.
11. Users can request an email containing their report link through the Resend integration.

## 5. Frontend Architecture

The frontend is built with Next.js App Router and React.

The landing page introduces the product, while the analyzer provides workload inputs and displays cost estimates and optimization recommendations.

Workload form data is persisted in browser local storage so that users can retain their inputs after refreshing the page.

The results interface displays estimated monthly costs, annual savings, model alternatives, and optimization-lever contributions.

## 6. Backend API Architecture

The application uses Next.js API routes for server-side operations.

- `/api/intake`: Accepts plain-English workload descriptions and attempts structured extraction using the OpenAI API.
- `/api/reports`: Validates and saves report information in Supabase.
- `/api/send-email`: Uses Resend to send report links through email.

The intake endpoint supports fallback behavior when AI extraction is unavailable.

## 7. Cost Engine and Optimization

The cost engine calculates monthly input and output token costs using configured model prices.

The optimizer evaluates potential savings from:

- Switching to a less expensive model.
- Prompt caching.
- Batch processing.

The optimization calculations are deterministic and separate from AI extraction.

The current caching and batch savings are estimates based on configured assumptions. They should not be interpreted as guaranteed provider discounts.

## 8. Database and Report Sharing

Supabase PostgreSQL stores saved reports.

Each report includes workload information, calculated results, a unique sharing identifier, and creation information.

The public report page retrieves report data using the sharing identifier. Email and company information are excluded from the public report display.

Server-side Supabase credentials are used for privileged database operations and must never be exposed to browser code.

## 9. Security and Reliability

The application uses Zod schemas to validate structured workload information.

Environment variables hold external service credentials. Secret credentials must remain server-side and must not be committed to the Git repository.

The prototype includes basic rate limiting and request-size checks. These controls require further improvement before production deployment, including persistent rate limiting, robust request-body limits, and stronger abuse prevention.

Public report access is intended to expose only the report information required for sharing.

## 10. Testing and Continuous Integration

Vitest is used to test cost calculations, optimization logic, and workload validation.

ESLint checks code quality, and Next.js production builds verify application compilation and compatibility.

GitHub Actions runs automated tests, linting, and production builds when changes are pushed or pull requests are opened.

## 11. Future Improvements

Potential improvements include stronger model-quality evidence, more comprehensive API tests, persistent rate limiting, dynamic social-sharing images, improved mobile performance, and more robust production security.

The architecture is designed to keep cost calculations separate from external AI services so that manual analysis remains available even when AI intake is unavailable.