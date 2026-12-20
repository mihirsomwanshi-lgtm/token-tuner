# Pricing Sources

## Purpose

This document records official pricing references used by TokenTuner.

TokenTuner's cost calculations are deterministic. AI is not used to calculate prices.

## Official Provider Pricing References

| Provider | Official pricing reference 
## Model Pricing Verification

| Model | Input (per million tokens) | Output (per million tokens) | Last checked |
|---|---:|---:|---|
| Claude Haiku 4.5 | $0.50 | $2.50 | 2026-12-20 ||
|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing |
| Anthropic | https://www.anthropic.com/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://mistral.ai/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ |
| Groq | https://groq.com/pricing |
| Together AI | https://www.together.ai/pricing |

## Pricing Method

TokenTuner estimates monthly costs using:

- Monthly request volume
- Average input tokens per request
- Average output tokens per request
- Provider input price per million tokens
- Provider output price per million tokens

Formula:

Monthly cost =
(input tokens × input price / 1,000,000)
+
(output tokens × output price / 1,000,000)

## Important Limitations

- Prices can change without notice.
- Actual costs may depend on model, region, usage tier, and provider-specific conditions.
- Discounts and caching benefits depend on provider eligibility.
- Estimates are not guaranteed invoices.
- Users should verify current prices using the official provider links.

## Maintenance

Pricing references should be checked before every production release.

The application should display the date on which each model's pricing was last verified.
