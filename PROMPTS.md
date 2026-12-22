# TokenTuner — AI Intake Prompts

## 1. Purpose

TokenTuner uses an LLM to convert plain-English descriptions of AI workloads into structured JSON.

The LLM is used only for information extraction. It does not calculate costs, estimate savings, determine model pricing, or select optimization strategies.

All cost calculations and optimization comparisons are performed by deterministic TypeScript code.

## 2. Model and API Configuration

- Provider: OpenAI
- Model: `gpt-4o-mini`
- API: Chat Completions
- Temperature: `0`
- Response format: JSON object
- API key: `OPENAI_API_KEY`, accessed only on the server.

## 3. Full System Prompt

The following is the system prompt currently used in `src/app/api/intake/route.ts`:

```text
Extract an LLM workload into JSON.
Return only these fields:
name, provider, model, monthlyRequests,
averageInputTokens, averageOutputTokens, task,
quality, repeatedInputShare, batchEligibleShare.

Use these exact allowed values:
provider: OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, Groq, Together AI.
task: Chat, Classification / extraction, Summarisation, Code generation, RAG / Q&A, Agentic / multi-step.
quality: Must stay frontier, Good enough, Cheapest that works.

If a value is missing, make a reasonable estimate and do not invent precise facts.
Use 0 for unknown repeatedInputShare and batchEligibleShare.
Return valid JSON only.
```

## 4. User Prompt Template

The application sends the user's description directly as the user message.

```text
{user-provided workload description}
```

Example:

```text
I use OpenAI GPT-4o for customer support.
I handle 10000 requests per month, with around
1000 input tokens and 500 output tokens per request.
Good enough quality is acceptable.
```

The request is validated before it is sent to the LLM. The description must contain at least 10 and no more than 2000 characters.

## 5. Expected JSON Output

The LLM is expected to return a JSON object with these fields:

```json
{
  "name": "Customer support",
  "provider": "OpenAI",
  "model": "GPT-4o",
  "monthlyRequests": 10000,
  "averageInputTokens": 1000,
  "averageOutputTokens": 500,
  "task": "Chat",
  "quality": "Good enough",
  "repeatedInputShare": 0,
  "batchEligibleShare": 0
}
```

This is an illustrative example, not a guaranteed model response.

## 6. Zod Validation Schema

The application validates the parsed JSON using `intakeSchema` in `src/lib/intake-schema.ts`.

| Field | Validation |
|---|---|
| name | String, 1–100 characters |
| provider | One of seven supported providers |
| model | String, 1–100 characters |
| monthlyRequests | Positive number |
| averageInputTokens | Nonnegative number |
| averageOutputTokens | Nonnegative number |
| task | One of six supported task categories |
| quality | One of three quality preferences |
| repeatedInputShare | Number from 0 to 100 |
| batchEligibleShare | Number from 0 to 100 |

Allowed providers:
- OpenAI
- Anthropic
- Google Gemini
- Mistral
- DeepSeek
- Groq
- Together AI

Allowed task categories:
- Chat
- Classification / extraction
- Summarisation
- Code generation
- RAG / Q&A
- Agentic / multi-step

Allowed quality preferences:
- Must stay frontier
- Good enough
- Cheapest that works

The validated data, rather than the raw LLM response, is returned to the application.

## 7. Why This Prompt Design?

- A fixed list of fields makes the output predictable.
- Enumerated provider, task, and quality values reduce inconsistent labels.
- JSON response mode makes structured parsing easier.
- Temperature zero encourages consistent extraction.
- Zod validation provides a separate application-level check.
- Keeping calculations outside the LLM makes cost estimates reproducible and testable.
- Manual entry provides an alternative when AI intake is unavailable.

## 8. Failure Handling and Fallback

The API returns a manual-entry fallback when:
- The OpenAI API key is missing.
- The provider reports an API or credit error.
- The response is empty.
- The response cannot be parsed as JSON.
- The extracted data fails Zod validation.

The application does not treat an invalid extraction as a successful workload.

## 9. Failed Attempts and Limitations

Observed limitation:
- Live AI intake testing was limited by unavailable OpenAI API credits. The manual-entry workflow remained available.

Known prompt limitations:
- The prompt asks the model to estimate missing information, which can introduce inaccurate assumptions.
- The current schema does not distinguish user-provided values from AI-inferred values.
- Unknown repeated-input and batch-eligible shares default to zero.
- Zod checks structure and allowed values, but cannot establish that estimated token counts or model names are factually correct.
-The implementation includes a Supabase-backed $5/day LLM spending budget using database reservations and usage settlement. However, the complete budget lifecycle has not yet been verified through a successful live OpenAI request. Persistent distributed rate limiting for the AI intake endpoint has not yet been verified.

No unverified prompt experiments or benchmark results are claimed.

## 10. Separation of Responsibilities

| Responsibility | Implementation |
|---|---|
| Plain-English extraction | OpenAI `gpt-4o-mini` |
| Request validation | Zod request schema |
| AI response validation | `intakeSchema` |
| Cost calculation | Deterministic TypeScript cost engine |
| Pricing data | Model pricing catalogue |
| Savings and optimization | Deterministic optimization logic |
| Fallback | Manual workload entry |

This separation keeps the LLM responsible for extracting information while the application remains responsible for calculations and decisions.
