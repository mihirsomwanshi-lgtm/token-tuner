# TokenTuner — Unit Economics

## 1. Business Model

TokenTuner is initially designed as a free, self-service LLM cost optimization tool.

The product helps developers and businesses estimate their monthly LLM spending and identify potential savings through model selection, prompt caching, and batch processing.

A future business model could combine a free tier with paid plans for teams requiring advanced reporting and collaboration.

## 2. Revenue Opportunities

Potential future revenue streams include:

- **Free tier:** Basic workload entry, cost estimates, and shareable reports.
- **Pro tier:** Multiple saved projects, advanced comparisons, and historical reports.
- **Team tier:** Shared workspaces, team reporting, and collaboration.
- **Enterprise tier:** Custom reporting and additional organizational features.

These are proposed plans, not currently implemented subscriptions.

## 3. Operating Costs

The main operating cost categories are:

| Cost category | Current approach |
|---|---|
| Web hosting | Start with a free hosting tier |
| Database | Supabase free tier |
| Email delivery | Resend, subject to its free-tier limits |
| AI extraction | Optional; currently unavailable without API credits |
| Domain | Optional domain purchase |
| Monitoring | Free-tier tools where possible |

Actual operating costs depend on usage, provider limits, and future hosting choices.

## 4. AI Usage Economics

AI extraction is a convenience feature rather than a requirement for the core product.

The cost calculator uses deterministic TypeScript calculations and does not need an LLM API call.

Manual workload entry remains available when AI extraction is unavailable. This helps keep the main product usable without creating an AI inference expense for every calculation.

Before enabling paid AI extraction at scale, TokenTuner should measure the average cost per successful extraction and enforce a daily spending limit.

## 5. Example Revenue Scenario

The following is a hypothetical planning example, not actual revenue or customer data.

Assume a future Pro plan costs $10 per month.

If 100 customers subscribe:

Monthly revenue = 100 × $10 = $1,000.

If operating expenses are $200 per month, the amount remaining before taxes, payment processing, and other costs is $800.

This scenario is intended only to illustrate the business model.

## 6. Key Metrics

TokenTuner should track:

- Monthly recurring revenue (MRR).
- Number of paying customers.
- Customer acquisition cost (CAC).
- Average revenue per user (ARPU).
- Monthly operating expenses.
- Gross margin.
- Customer churn.
- AI extraction cost per successful request.

## 7. Financial Risks

The largest risks include unexpectedly high AI usage, hosting costs increasing with traffic, email delivery costs, and users losing trust because of inaccurate pricing information.

To reduce these risks, TokenTuner should begin with free infrastructure, keep AI extraction optional, validate pricing sources, and monitor usage before introducing paid features.

## 8. Next Steps

Before launching paid subscriptions, validate demand through real customer conversations and product usage.

Measure actual infrastructure and API expenses, test willingness to pay, and introduce paid plans only when customers demonstrate a clear need for additional functionality.
