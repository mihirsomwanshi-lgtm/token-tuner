# TokenTuner — Test Documentation

## 1. Automated Test Framework

- Framework: Vitest
- Language: TypeScript
- Test location: `src/lib/`

## 2. Cost Engine Tests

The following tests are implemented:

| Test | Expected result |
|---|---|
| Calculate input and output token costs | Correct monthly cost |
| Zero monthly requests | Zero cost |
| Reject negative request volume | Error |
| Reject negative pricing | Error |
| Reject invalid numeric inputs | Error |

## 3. Optimization Tests

| Test | Expected result |
|---|---|
| Calculate baseline cost | Correct baseline |
| Calculate caching savings | Correct savings |
| Combine caching and batch savings | No double-counting under the prototype's disjoint-traffic assumption |
| Reject invalid optimization percentages | Error |
| Reject negative optimization inputs | Error |

## 4. Optimizer Tests

Four additional automated tests cover:
- Model recommendation behavior.
- Monthly savings calculation.
- Annual savings calculation.
- Invalid optimization inputs.

## 5. AI Intake Validation Tests

These cases must be automated and verified before the AI intake is considered fully tested:

1. Valid structured workload JSON passes Zod validation.
2. Invalid provider, missing required fields, or invalid numeric values are rejected.

## 6. API and Integration Checks

Manual checks performed:
- Supabase report saving succeeded.
- Public report link opened the saved report.
- Resend successfully delivered a report email.
- AI intake endpoint returned a manual-entry fallback when API credits were exhausted.
- Production build completed successfully.

## 7. Test Results

## Latest automated test results

Command: `npx vitest run`

- Test files: 4 passed
- Tests: 17 passed
- Failed: 0
- Duration: 605 ms

All 17 automated tests passed on December 20, 2026.