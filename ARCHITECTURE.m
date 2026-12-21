# TokenTuner — System Architecture

## 1. Overview

TokenTuner is a web application that helps developers estimate and optimize monthly spending on Large Language Models (LLMs).

Users enter workload information, calculate estimated costs, explore optimization opportunities, save reports, and share reports through public links.

The application separates deterministic cost calculations from optional AI-powered workload extraction. This allows manual analysis to remain available even when the AI service is unavailable.

## 2. Technology Stack

- **Frontend:** Next.js, React, TypeScript and Tailwind CSS.
- **Validation:** Zod.
- **Database:** Supabase PostgreSQL.
- **AI extraction:** OpenAI API.
- **Email delivery:** Resend.
- **Charts:** Recharts.
- **Testing:** Vitest.
- **UI components:** shadcn/ui and Lucide icons.
- **Hosting:** Vercel.
- **CI:** GitHub Actions.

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
5. Extracted values are validated and can be reviewed by the user.
6. The deterministic cost engine calculates monthly costs.
7. The optimizer evaluates model switching, caching, and batch-processing opportunities.
8. Results and estimated savings are displayed in the analyzer.
9. Users can save reports through the reports API, which stores report information in Supabase.
10. Each saved report receives a unique share identifier.
11. Visitors can open a public report page using its sharing link.
12. Users can request an email containing their report link through the Resend integration.

## 5. Frontend Architecture

The frontend uses Next.js App Router and React.

The landing page introduces the product, while the analyzer provides workload inputs and displays cost estimates and optimization recommendations.

Workload form data is persisted in browser local storage so users can retain their inputs after refreshing the page.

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

Model recommendations are price-based prototype suggestions. The application does not yet independently verify quality equivalence across models and workloads.
## 8. LLM Cost and Latency Controls

AI is used only for optional workload extraction. It is not used for token-cost calculations or optimization arithmetic.

This design reduces unnecessary LLM calls and keeps manual analysis available without AI.

The intake endpoint uses OpenAI's `gpt-4o-mini` model and validates structured output using application schemas. If extraction fails or AI credits are unavailable, users can enter workload information manually.

### Daily LLM Budget Protection

The application implements a persistent daily LLM spending budget using Supabase PostgreSQL.

- The configured daily spending limit is **$5 USD**.
- Before calling OpenAI, the API reserves up to $0.01 for the request.
- The `reserve_llm_budget` database function atomically checks available budget and records reservations.
- After the AI request, the API calculates estimated actual cost using returned token usage and configured model pricing.
- The `settle_llm_budget` function converts reservations into recorded spending and prevents duplicate settlement.
- Budget functions are executable by the `postgres` and `service_role` database roles, not ordinary anonymous or authenticated roles.
- When the budget is exhausted or reservation fails, the API falls back to manual workload entry.

The reservation and settlement functions, database constraints, and permissions have been inspected. However, a successful live AI request has not yet been used to verify the complete budget lifecycle.

### Current Limitations

- Reservations can remain pending after certain failures and require a recovery or reconciliation mechanism.
- Dedicated persistent rate limiting for AI intake has not yet been verified.
- OpenAI account-level usage and billing limits remain separate from the application's daily budget.
- Request latency depends on the external AI provider.

The application should be monitored for pending reservations, budget settlement failures, and unexpected usage. Additional abuse protection and operational monitoring are required before production hardening.

## 9. Database and Report Sharing

Supabase PostgreSQL stores saved reports.

Each report includes workload information, calculated results, a unique sharing identifier, and creation information.

The public report page retrieves report data using the sharing identifier. Email and company information are excluded from the public report display.

Server-side Supabase credentials are used for privileged database operations and must never be exposed to browser code.

Public report access should expose only the information required for sharing.


## 10. Security and Reliability

The application uses Zod schemas to validate structured workload information.

Environment variables hold external service credentials. Secret credentials must remain server-side and must not be committed to the Git repository.

### Implemented Protections

- The AI intake endpoint uses a persistent Supabase-backed daily spending budget with a configured $5 USD limit.
- Budget reservations are created atomically before OpenAI requests.
- Actual AI usage costs are recorded through a database settlement function.
- Budget functions are restricted to the `postgres` and `service_role` database roles.
- The prompt optimizer rejects prompts exceeding 10,000 characters.
- The prompt optimizer accepts only POST and OPTIONS requests.
- The prompt optimizer uses an in-memory IP-based rate limiter.
- Selected API routes validate request data and enforce request-size limits.

### Known Security Limitations

- Rate limiting currently uses in-memory state, which is not shared across server instances and can reset after restarts.
- IP-based limiting needs a trusted proxy configuration; client-supplied forwarding headers should not be trusted without verification.
- AI budget reservations can remain pending after certain failures. A recovery and reconciliation mechanism is still needed.
- AI budget protection has not yet been verified through a successful live OpenAI request.
- Request-body limits should be enforced while reading the body, not only by relying on the Content-Length header.
- Public report access and submitted report data need further security review before handling sensitive business information.

These protections reduce common risks but do not establish that the application is fully production-hardened.

## 11. Testing and Continuous Integration

Vitest tests cost calculations, optimization logic, and workload validation.

ESLint checks code quality, TypeScript checks type correctness, and production builds verify application compilation.

GitHub Actions runs automated tests, linting, type checks, and production builds on repository changes.

## 12. Scaling to 10,000 Reports per Day

The current application is a prototype. Supporting 10,000 reports per day would require additional infrastructure and testing.

A potential scaling approach:

1. **Stateless application servers:** Deploy multiple Next.js instances behind the hosting platform's routing infrastructure.
2. **Managed database:** Use Supabase PostgreSQL with appropriate connection pooling, indexes, backups, and query monitoring.
3. **Persistent rate limiting:** Replace in-memory rate limits with a shared store such as Redis or an equivalent distributed service.
4. **Asynchronous email:** Move email delivery to a background queue so report creation does not wait for email delivery.
5. **Caching:** Cache frequently requested public report data where appropriate, while respecting report visibility and privacy.
6. **LLM isolation:** Keep AI intake separate from report saving and deterministic calculations. Enforce usage budgets and concurrency limits.
7. **Monitoring:** Track API latency, error rates, database performance, LLM usage, email failures, and rate-limit events.
8. **Load testing:** Test concurrent report creation and retrieval before claiming the target capacity.

At 10,000 reports per day, the average request volume is approximately 0.12 reports per second. Actual capacity planning must also account for traffic spikes, report reads, database writes, and email activity.

These are proposed scaling improvements, not capabilities already verified in the current deployment.


## 13. Future Improvements

- Add automatic recovery and reconciliation for pending LLM budget reservations.
- Perform a successful live AI request test to verify the complete budget reservation and settlement lifecycle.
- Implement persistent distributed rate limiting across application instances.
- Strengthen API abuse protection and trusted proxy handling.
- Add stronger request-body limits and timeout controls.
- Introduce task-specific model-quality evaluations.
- Implement asynchronous email delivery.
- Improve mobile performance and accessibility.
- Add production monitoring for API errors, latency, database operations, and LLM spending.
- Perform load testing before claiming support for 10,000 reports per day.

The architecture keeps cost calculations independent of external AI services so manual analysis remains available even when AI intake is unavailable.
