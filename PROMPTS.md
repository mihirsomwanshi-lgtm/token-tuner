# TokenTuner — AI Intake Prompts

## Purpose

TokenTuner uses AI to convert plain-English descriptions of LLM workloads into structured data.

The AI is used only for information extraction and does not calculate costs, estimate savings, or select optimization strategies. All cost calculations are performed by the deterministic TypeScript cost engine.

## System Prompt

```text
Extract an LLM workload into JSON.

Return only these fields:
name, provider, model, monthlyRequests,
averageInputTokens, averageOutputTokens, task,
quality, repeatedInputShare, batchEligibleShare.

Use these exact allowed values:

provider:
OpenAI, Anthropic, Google Gemini, Mistral,
DeepSeek, Groq, Together AI.

task:
Chat, Classification / extraction, Summarisation,
Code generation, RAG / Q&A, Agentic / multi-step.

quality:
Must stay frontier, Good enough, Cheapest that works.

If a value is missing, make a reasonable estimate.
Use 0 for unknown repeatedInputShare and batchEligibleShare.
Return valid JSON only.
```

## Example User Input

"I use OpenAI GPT-4o for customer support. I handle 10000 requests per month, with around 1000 input tokens and 500 output tokens per request. Good enough quality is acceptable."

## Validation

The extracted JSON is validated using Zod before it enters the application.

Invalid or incomplete responses are rejected and users can enter workload information manually.

## Cost Calculation Separation

AI never determines pricing or savings. The deterministic cost engine uses validated workload data and the model pricing catalogue.

## Failure Handling

If the OpenAI API is unavailable, has exhausted credits, or returns invalid data, TokenTuner displays a manual-entry fallback message.

## Privacy and Safety

- API keys remain on the server.
- User descriptions are limited to 2000 characters.
- AI output is validated before use.
- User-provided descriptions are treated as untrusted input.
