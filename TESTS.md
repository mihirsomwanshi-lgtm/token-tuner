# TokenTuner — Test Documentation

## 1. Automated Test Framework

- Framework: Vitest 2.1.9
- Language: TypeScript
- Test location: `src/lib/`
- Total test files: 4
- Total automated tests: 19

## 2. Cost Engine Tests

Five automated tests cover:
- Correct calculation of input and output token costs.
- Zero monthly requests producing zero cost.
- Rejection of negative request volume.
- Rejection of invalid negative pricing.
- Correct calculation of input-only workload costs when output tokens are zero.

## 3. Optimization Lever Tests

Five automated tests cover:
- Calculation of caching savings.
- Calculation of batch-processing savings.
- Combined caching and batch savings without double-counting under the prototype's disjoint-traffic assumption.
- Rejection of invalid optimization percentages.
- Rejection of invalid optimization inputs.

## 4. Optimizer Tests

Six automated tests cover:
- Comparison of current and alternative model costs.
- Rejection of percentages above 100.
- Rejection of unknown model IDs.
- Prevention of recommendations for more expensive models.
- Limiting cheaper model alternatives to a maximum of three.
- Returning no alternatives when frontier quality is required.

## 5. AI Intake Validation Tests

Four automated tests cover:
- Acceptance of valid structured workload data.
- Rejection of unsupported providers.
- Rejection of negative monthly request values.
- Rejection of missing model information.

These tests validate the Zod intake schema. They do not establish that live AI extraction works without API credits.

## 6. API and Integration Checks

Manual checks performed:
- Supabase report saving succeeded.
- Public report link opened the saved report.
- Resend successfully delivered a report email.
- AI intake endpoint returned a manual-entry fallback when API credits were exhausted.
- Production build completed successfully.

These are manual checks, not part of the 19 automated Vitest tests.

## 7. Latest Test Results

Command: `npm test`

- Test files: 4 passed
- Tests: 20 passed
- Failed: 0

Latest verified run: December 21, 2026.

Latest verified run: December 20, 2026.

## 8. Production Build Verification

Command: `npm run build`

Result: Successful.

- Next.js compilation completed.
- TypeScript checks completed.
- Static page generation completed.
- Production build finalized successfully.

