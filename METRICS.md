# TokenTuner — Product Metrics

## 1. Purpose

TokenTuner needs measurable indicators to understand whether users find the product useful, whether cost calculations work reliably, and whether the product can eventually support a sustainable business.

The initial focus is product value, activation, reliability, and user feedback rather than revenue.

## 2. North Star Metric

**North Star: Weekly Successful Cost Analyses**

This measures the number of completed cost analyses per week. A successful analysis means a visitor has entered a workload and received a cost estimate and optimization results.

A unique analysis should be counted once when a workload produces a valid cost estimate and optimization results. Repeated page visits should not count as completed analyses. Until analytics instrumentation is implemented, this metric cannot be measured reliably.

This metric reflects TokenTuner's primary value: helping users understand and compare estimated LLM costs.

The target should initially be to increase successful analyses week over week while maintaining calculation reliability.

## 3. Input Metrics

These indicators help explain changes in the North Star metric.

**Acquisition**
- Website visitors and unique visitors.
- Traffic sources.
- Landing page conversion rate.
- New versus returning visitors.

**Activation**
- Analyzer page visits.
- Workload entries started.
- Workload analyses completed.
- Analysis completion rate.

**Engagement**
- Analyses per visitor.
- Number of workloads compared.
- Reports successfully saved.
- Shareable reports generated.
- Returning visitors.

**Reliability**
- Cost analysis success and failure rates.
- Input validation failure rate.
- Database save success rate.
- Email delivery success rate.
- AI extraction success and fallback rates.
- Automated test pass rate.

## 4. Instrumentation Plan

These are proposed analytics events; they should not be treated as implemented until instrumentation is added and verified.

| Event | When to record |
|---|---|
| `analyzer_opened` | Visitor opens the analyzer |
| `workload_started` | Visitor begins entering a workload |
| `analysis_completed` | Cost analysis finishes successfully |
| `analysis_failed` | Analysis fails |
| `report_saved` | Report is saved successfully |
| `report_shared` | A shareable report is generated |
| `intake_fallback` | AI intake falls back to manual entry |

Use privacy-conscious analytics. Do not send email addresses, company names, full workload descriptions, API keys, or other sensitive information to analytics services. Prefer anonymous session identifiers and aggregated measurements.

## 5. Reliability and Business Metrics

Monitor:
- Cost calculation correctness using automated tests.
- Report retrieval and database errors.
- Hosting, database, email, and AI API expenses.
- Monthly recurring revenue and paying customers if monetization is introduced.
- Customer acquisition cost and gross margin when sufficient business data exists.

The optional AI intake has a $5 daily spending cap implemented through Supabase budget reservation and settlement functions. However, the complete budget flow has not yet been verified with a successful live AI request. It should be tested before relying on it in production.

## 6. Pivot Metric

A key pivot signal would be a consistently low percentage of visitors completing their first cost analysis despite receiving relevant traffic.

For example, if fewer than 20% of analyzer visitors complete an analysis over a meaningful observation period, investigate usability, onboarding, and input complexity.

If interviews and usage data show that users value expense tracking more than model optimization, consider shifting toward broader AI expense tracking. The 20% threshold is a proposed decision rule, not an observed result.

## 7. Initial Success Criteria

These are proposed targets, not measured results:

- At least 95% successful cost analysis requests.
- At least 99% successful report retrieval requests.
- Zero known cases of private email information appearing on public reports.
- All automated tests passing.
- Successful report-sharing and email-delivery tests.
  
These targets will be evaluated using application logs, automated tests, and verified analytics after instrumentation is implemented. They are proposed acceptance criteria, not current production measurements.

## 8. Review Process

Once analytics are implemented, review the metrics weekly. Identify where visitors abandon the workflow, investigate failures, and use customer feedback to prioritize improvements.

Never present proposed targets or hypothetical projections as actual product performance.
