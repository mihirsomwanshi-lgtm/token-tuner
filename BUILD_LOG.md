# TokenTuner — Build Log

## Day 1 — Project Setup and Interface
**Work completed:**
- Created the Next.js project using TypeScript and Tailwind CSS.
- Set up the project structure and dependencies.
- Built the TokenTuner landing page.
- Created the initial workload analyzer interface.

**Outcome:** Application setup and initial UI completed.

## Day 2 — Workload Intake
**Work completed:**
- Created the workload validation schema using Zod.
- Added an AI intake API endpoint using OpenAI.
- Added structured JSON extraction and validation.
- Documented the AI prompts in PROMPTS.md.

**Outcome:** AI intake implementation completed. Live extraction testing is limited by unavailable API credits. Manual entry remains available.

## Day 3 — Cost Engine and Model Optimization

**Work completed:**
- Implemented deterministic monthly token-cost calculations.
- Added model pricing data for supported providers and models.
- Implemented prompt caching and batch-processing savings estimates.
- Added model recommendation logic based on listed prices and quality requirements.
- Added a comparison of up to three cheaper model alternatives.
- Added a restriction preventing alternative suggestions when frontier quality is required.
- Added automated tests for model alternatives and frontier-quality behavior.

**Testing and verification:**
- All 19 automated tests passed.
- TypeScript checks passed.
- Production build completed successfully.

**Outcome:** Core cost calculation and model optimization features implemented and verified. Provider-specific discount assumptions and model quality equivalence still require further validation.
## Day 4 — Reports and Sharing
**Work completed:**
- Added report saving through Supabase.
- Created public report URLs.
- Built the shared report page.
- Added page metadata for social sharing.
- Added email delivery through Resend.
### Day 4 — Shareable Reports and Social Previews

- Replaced the hardcoded public report URL with the `NEXT_PUBLIC_APP_URL` environment variable.
- Added Open Graph metadata for shared report links.
- Added Twitter card metadata.
- Created a dynamic Open Graph image using Next.js `ImageResponse`.
- Adjusted the image route to work with Next.js Cache Components by removing the incompatible Edge runtime declaration.
- Verified the production build successfully.
- Ran the automated test suite: all 19 tests passed.

**Status:** Day 4 sharing and social-preview implementation completed. Deployment and live social-preview verification remain pending.
**Outcome:** Report saving, sharing and email delivery tested successfully.


## Day 5 — Validation and Security
**Work completed:**
- Added API request validation.
- Added basic rate limiting.
- Configured environment variables.
- Restricted anonymous access to the reports table.
- Added manual fallback handling for unavailable AI credits.
- Removed temporary database testing endpoints.

**Outcome

- Added automated AI intake schema validation tests.
- Verified all 17 automated tests pass.
- Fixed shared report page rendering for Next.js Cache Components.
- Confirmed production build completes successfully.
### Day 5 — Backend Validation and API Protection

- Improved the report-saving API with actual request-body size validation.
- Added limits of 20 workloads and 20 report entries per request.
- Kept Zod schema validation for incoming report data.
- Improved the email API with a 10 KB request-body limit.
- Restricted email report links to the configured TokenTuner app origin and report path.
- Added rate limiting to email sending using the existing rate-limit utility.
- Verified the automated test suite: 19 tests passed.
- Verified the Next.js production build successfully.

**Remaining production work:** Replace the in-memory rate limiter with a distributed solution, validate saved report ownership and existence before sending emails, and add stronger abuse protection.