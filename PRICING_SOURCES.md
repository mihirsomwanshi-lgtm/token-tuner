# Pricing Sources

## Purpose

This document records the official pricing references used by TokenTuner.

TokenTuner uses deterministic calculations for cost estimates. AI is not used to calculate prices.

All prices below are in USD per one million tokens.

## Official Provider Pricing References

| Provider | Official pricing reference |
|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing |
| Anthropic | https://www.anthropic.com/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://docs.mistral.ai/inference/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ |
| Groq | https://console.groq.com/docs/model/openai/gpt-oss-20b |
| Together AI | https://www.together.ai/pricing |

## Model Pricing Verification

The following standard input and output prices are used by the application.

| Provider | Model | Input ($/1M) | Output ($/1M) | Last checked |
|---|---|---:|---:|---|
| OpenAI | GPT-5.4 mini | 0.75 | 4.50 | 2026-12-20 |
| Anthropic | Claude Sonnet 5 | 2.00 | 10.00 | 2026-12-20 |
| Anthropic | Claude Haiku 4.5 | 1.00 | 5.00 | 2026-12-20 |
| DeepSeek | DeepSeek V4.1 Flash 1214 | 0.30 | 1.20 | 2026-12-20 |
| DeepSeek | DeepSeek V4 Pro | 1.32 | 3.96 | 2026-12-20 |
| Google Gemini | Gemini 3.8 Flash | 0.75 | 3.75 | 2026-12-21 |
| Mistral | Mistral Small 4 | 0.15 | 0.60 | 2026-12-21 |
| Groq | GPT-OSS 20B | 0.17 | 0.36 | 2026-12-21 |
| Together AI | GLM-5.3 Flash | 0.15 | 0.50 | 2026-12-21 |

## Pricing Notes

- OpenAI prices represent standard token pricing for GPT-5.4 mini.
- Anthropic prices represent standard API pricing. Batch processing and prompt caching can have different rates.
- Gemini 3.8 Flash uses the introductory paid pricing through December 31, 2026. The listed price is scheduled to increase on January 1, 2027.
- Mistral Small 4 uses standard API pricing.
- DeepSeek prices use peak-hour rates. Off-peak rates are lower.
- Groq prices represent hosted GPT-OSS 20B inference.
- Together AI prices represent serverless inference for GLM-5.3 Flash.

## Pricing Method

TokenTuner estimates monthly costs using:

- Monthly request volume
- Average input tokens per request
- Average output tokens per request
- Provider input price per million tokens
- Provider output price per million tokens

### Formula

Monthly input cost:

`(monthly requests × average input tokens × input price) / 1,000,000`

Monthly output cost:

`(monthly requests × average output tokens × output price) / 1,000,000`

Monthly estimated cost:

`monthly input cost + monthly output cost`

## Important Limitations

- Provider prices can change without notice.
- Actual costs may depend on model version, region, usage tier, and provider-specific conditions.
- Cached input and batch processing may have separate prices.
- DeepSeek uses peak and off-peak pricing.
- Gemini introductory pricing is time-limited.
- TokenTuner estimates are not guaranteed invoices.
- Users should verify current prices using the official provider links before making purchasing decisions.

## Maintenance

Pricing references should be checked before every production release.

The application should display the date on which each model's pricing was last verified.

When a provider changes its pricing, update both `src/lib/model-pricing.ts` and this document.
