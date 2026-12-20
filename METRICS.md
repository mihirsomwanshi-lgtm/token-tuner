# TokenTuner — Product Metrics

## 1. Purpose

TokenTuner needs measurable indicators to understand whether users find the product useful, whether the cost calculator works reliably, and whether the product can eventually support a sustainable business.

The initial focus should be product engagement, reliability, and user feedback rather than revenue.

## 2. Acquisition Metrics

Measure how users discover TokenTuner.

- Website visitors.
- Unique visitors.
- Traffic sources.
- Landing page conversion rate.
- New versus returning visitors.

## 3. Activation Metrics

Activation indicates whether a visitor successfully experiences the main product value.

Track:

- Analyzer page visits.
- Workload entries started.
- Workload analyses completed.
- Reports successfully saved.
- Shareable reports generated.

A useful activation definition is a visitor who completes at least one cost analysis.

## 4. Engagement Metrics

Measure whether users continue interacting with the product.

- Cost analyses per user.
- Number of workloads created.
- Reports shared.
- Email report requests.
- Returning users.
- Repeat analyses.

## 5. Reliability Metrics

The calculator must be accurate and dependable.

Track:

- API request success rate.
- API validation failure rate.
- Database save success rate.
- Email delivery success rate.
- AI extraction success and fallback rates.
- Production build status.
- Automated test pass rate.

Cost calculations should be tested with known input values to prevent accidental financial calculation errors.

## 6. Cost and Business Metrics

As the product grows, monitor:

- Hosting expenses.
- Database expenses.
- Email delivery expenses.
- AI API expenses.
- Monthly recurring revenue.
- Paying customers.
- Customer acquisition cost.
- Gross margin.

The AI extraction feature should have a configurable spending limit to prevent unexpected API costs.

## 7. Privacy and Data Protection

Only collect information necessary to operate and improve TokenTuner.

Public reports must not expose private email addresses or company information. Any future analytics implementation should avoid collecting sensitive workload information unnecessarily.

## 8. Initial Success Criteria

The following are proposed targets, not measured results:

- At least 95% successful cost analysis requests.
- At least 99% successful report retrieval requests.
- Zero known cases of private email information appearing on public reports.
- All automated tests passing.
- Successful report sharing and email delivery tests.

These targets should be reviewed after real usage data becomes available.

## 9. Next Steps

Add privacy-conscious analytics after the product is deployed.

Review metrics weekly, identify where users abandon the workflow, and use feedback to prioritize improvements.

Do not report hypothetical targets as actual product performance.