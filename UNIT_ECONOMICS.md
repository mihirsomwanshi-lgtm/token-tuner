# TokenTuner — Unit Economics

## 1. Business Model

TokenTuner is initially designed as a free, self-service LLM cost optimization tool.

The product helps developers and businesses estimate monthly LLM spending and identify potential savings through model selection, prompt caching, and batch processing.

A future business model could combine a free tier with paid plans for teams requiring advanced reporting and collaboration.

All prices and financial projections below are hypothetical planning assumptions, not actual revenue or validated customer demand.

## 2. Revenue Opportunities

Potential future revenue streams include:

- **Free:** Basic workload entry, cost estimates, and shareable reports.
- **Pro ($20/month):** Multiple saved projects, advanced comparisons, and historical reports.
- **Team ($30/month):** Shared workspaces, team reporting, and collaboration.
- **Enterprise:** Custom reporting and organizational features, with individually negotiated pricing.

These plans are proposals. Paid subscriptions are not currently implemented.


## 3. Customer Acquisition Channels and CAC

Initial acquisition channels would include developer communities, technical articles, social media, and direct outreach to indie developers and early-stage startups.

Organic communities and educational content are attractive because they can generate relevant visitors without large advertising budgets. Direct outreach can also provide useful feedback.

For planning purposes, assume:
- Monthly acquisition spending: $500.
- New paying customers attributed to that spending: 20.
- Illustrative CAC: $500 / 20 = $25 per paying customer.
At the hypothetical 0.5% visitor-to-paid conversion rate described in Section 4, acquiring 20 paying customers would require approximately 4,000 qualified website visitors. This is an implied planning estimate, not an observed result.

This $25 CAC is a target assumption, not a measured result. Founder time and unpaid marketing effort are not included, so the true economic acquisition cost could be higher.

## 4. Conversion Assumptions

An illustrative funnel for 1,000 qualified website visitors:

| Funnel stage | Assumed conversion | Users |
|---|---:|---:|
| Website visitors | — | 1,000 |
| Free account or signup interest | 10% | 100 |
| Complete a useful analysis | 50% of signups | 50 |
| Become paying customers | 10% of completed analyses | 5 |

This represents a hypothetical 0.5% visitor-to-paid conversion rate. TokenTuner currently does not require login, so signup interest would need to be measured through an appropriate future signup or upgrade flow.

These assumptions must be tested with real product usage.

## 5. Operating Costs and AI Economics

Potential operating costs include hosting, database usage, email delivery, monitoring, payment processing, and optional AI extraction.

The core calculator uses deterministic TypeScript calculations and does not require an LLM API call. Manual workload entry remains available when AI extraction is unavailable.

Before enabling AI extraction at scale, TokenTuner has implemented a Supabase-backed $5/day AI spending budget. Its complete reservation and settlement lifecycle still needs verification through a successful live AI request. Cost per successful extraction must also be measured before increasing usage.
AI extraction unit economics should be tracked as:

- Cost per successful extraction = Total AI API spending / Successful extractions.
- Extraction failure rate = Failed extraction requests / Total extraction requests.
- Average cost per request = Total AI API spending / Total extraction requests.

These metrics should be reviewed alongside the daily spending cap before increasing usage.

## 6. Illustrative Path to $1 Million ARR

Assume the future Pro plan costs $20 per month.

- Required paying customers: approximately 4,167.
- Monthly recurring revenue: 4,167 × $20 = $83,340.
- Annual recurring revenue: $83,340 × 12 = $1,000,080.
This calculation represents gross subscription revenue before payment processing fees, hosting, database costs, support, taxes, refunds, and customer churn.

At the hypothetical $25 CAC, acquiring 4,167 paying customers would require approximately $104,175 in acquisition spending, excluding churn and other costs.

This is a revenue target, not a forecast. Reaching it would require strong retention, a repeatable acquisition channel, and demonstrated willingness to pay.

## 7. Key Metrics and Risks

TokenTuner should measure MRR, paying customers, CAC by channel, visitor-to-paid conversion, ARPU, churn, gross margin, infrastructure expenses, and AI extraction cost per successful request.

Major risks include inaccurate provider pricing, weak willingness to pay, high acquisition costs, unexpectedly high infrastructure usage, and AI spending without adequate controls.

## 8. Next Steps

Validate demand through genuine customer conversations and product usage before implementing paid subscriptions. Measure actual acquisition costs and infrastructure expenses, test willingness to pay, and only introduce paid plans when customers demonstrate a clear need for additional functionality.
