# TokenTuner — System Architecture

## 1. Overview

TokenTuner is a web application that helps developers estimate and optimize monthly spending on Large Language Models (LLMs).

It accepts workload information, calculates estimated costs, recommends optimization opportunities, saves reports, and allows users to share reports through public links.

## 2. Technology Stack

- **Frontend:** Next.js, React, TypeScript and Tailwind CSS.
- **Validation:** Zod.
- **Database:** Supabase PostgreSQL.
- **AI extraction:** OpenAI API.
- **Email delivery:** Resend.
- **Charts:** Recharts.
- **Testing:** Vitest.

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
│       └── supabase-admin.ts
├── PROMPTS.md
├── MODEL_TIERS.md
└── ARCHITECTURE.md
```

## 4. Main Data Flow

1. A visitor opens TokenTuner.
2. The visitor enters one or more LLM workloads.
3. Workload information is validated using Zod.
4. Optional AI intake extracts structured information from plain-English descriptions.
5. The deterministic cost engine calculates monthly costs.
6. The optimizer evaluates model switching, caching and batch-processing opportunities.
7. Results are displayed in the analyzer.
8. Users can save reports to Supabase.
9. A
