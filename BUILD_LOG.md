## Day 1 — 2026-12-18

**Hours worked:** Approximately 5–6 hours

**Shipped today:**
- Created the Next.js project using TypeScript and Tailwind CSS.
- Set up the project folder structure and dependencies.
- Built the initial landing page.
- Started the workload analyzer interface.

**Learned:**
- Learned how the Next.js project is structured.
- Practiced setting up a TypeScript and Tailwind CSS application.

**Stuck on:**
- No major blocker recorded.

**Tomorrow:**
- Build the workload input and validation flow.
- Start implementing AI-powered workload intake.

## Day 2 — 2026-12-19

**Hours worked:** Approximately 5–6 hours

**Shipped today:**
- Built the workload input form.
- Added Zod schema validation for workload data.
- Created the OpenAI-powered intake API endpoint.
- Implemented structured JSON extraction and validation.
- Documented the AI prompts in `PROMPTS.md`.

**Learned:**
- Learned how to validate structured data using Zod.
- Practiced designing prompts for structured LLM output.
- Learned how to handle API responses safely.

**Stuck on:**
- Live AI intake testing was limited by unavailable OpenAI API credits.
- Manual workload entry remained available as a fallback.

**Tomorrow:**
- Implement deterministic cost calculations.
- Add model pricing and optimization recommendations.
- Test the cost engine.

## Day 3 — 2026-12-20

**Hours worked:** Approximately 5–6 hours

**Shipped today:**
- Implemented deterministic monthly cost calculations.
- Added model pricing data.
- Implemented caching and batch-processing savings calculations.
- Built model optimization and recommendation logic.
- Added comparisons between cheaper model alternatives.
- Wrote automated tests for the cost engine and optimization logic.

**Learned:**
- Learned how token usage and per-million-token pricing affect monthly costs.
- Understood how caching and batch discounts can reduce AI expenses.
- Learned why cost calculations should be deterministic rather than delegated to an LLM.

**Stuck on:**
- Model quality equivalence and optimization assumptions still needed further validation.

**Tomorrow:**
- Implement report saving and sharing.
- Add public report pages.
- Integrate email delivery and report previews.

## Day 4 — 2026-12-21

**Hours worked:** Approximately 5–6 hours

**Shipped today:**
- Integrated Supabase to save generated reports.
- Created unique public report URLs.
- Built the public report viewing page.
- Added social sharing metadata and a dynamic preview image.
- Integrated transactional email delivery using Resend.
- Added API request validation and basic rate limiting.

**Learned:**
- Learned how to store and retrieve reports using Supabase.
- Understood how public sharing links work.
- Learned how to integrate a transactional email service.
- Improved understanding of API validation and basic security controls.

**Stuck on:**
- The current in-memory rate limiter needs a more reliable distributed solution for production.
- Email delivery is limited by the current Resend sender verification setup.

**Tomorrow:**
- Review and improve project documentation.
- Verify deployment and automated CI checks.
- Test the complete application workflow and address remaining issues.