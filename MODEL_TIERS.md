# Model Tiers and Recommendation Rules

## Purpose

TokenTuner uses model tiers to help users identify lower-cost models that may be suitable for their workloads.

A lower API price does not automatically mean a model is a suitable replacement. Recommendations must consider task type, quality requirements, and available evaluation evidence.

## Quality Tiers

| Tier | Meaning | Recommendation rule |
|---|---|---|
| Frontier | Models intended for demanding reasoning, complex coding, and high-quality outputs. | Only recommend alternatives with supporting evidence for the relevant task. |
| Balanced | Models intended to balance output quality, capability, and cost. | Consider for common workloads when task-specific evidence supports the choice. |
| Economy | Lower-cost models intended for simpler or well-defined tasks. | Consider for classification, extraction, and other tasks where quality can be validated. |

## Workload-Specific Considerations

| Workload | What should be evaluated |
|---|---|
| Chat | Response quality, instruction following, and consistency |
| Classification / extraction | Accuracy, structured output, and error rate |
| Summarisation | Factual consistency and coverage |
| Code generation | Code correctness and relevant coding benchmarks |
| RAG / Q&A | Grounded answers and retrieval-based accuracy |
| Agentic / multi-step | Tool use, planning, and task completion |

## Evidence Requirements

Before assigning a model to a quality tier, collect:

1. Official model documentation.
2. Relevant public benchmark results.
3. Provider pricing documentation.
4. Benchmark date and evaluation methodology.
5. Limitations that affect the intended workload.

Useful benchmark sources include:

- [LMSYS Chatbot Arena](https://lmarena.ai/)
- [LiveBench](https://livebench.ai/)
- [SWE-bench](https://www.swebench.com/)
- [Artificial Analysis](https://artificialanalysis.ai/)

Pricing information alone is not quality evidence.

## Current Model Catalogue and Evidence Status

TokenTuner currently includes nine models across seven providers.

| Model | Provider | Proposed tier | Evidence status |
|---|---|---|---|
| GPT-5.4 mini | OpenAI | Unassigned | Task-specific comparison required |
| Claude Sonnet 5 | Anthropic | Unassigned | Independent workload validation required |
| Claude Haiku 4.5 | Anthropic | Unassigned | Public benchmark research and workload validation required |
| DeepSeek V4.1 Flash 1214 | DeepSeek | Unassigned | Public benchmark research and workload validation required |
| DeepSeek V4 Pro | DeepSeek | Unassigned | Independent workload validation required |
| Gemini 3.8 Flash | Google Gemini | Unassigned | Independent workload validation required |
| Mistral Small 4 | Mistral | Unassigned | Independent workload validation required |
| GPT-OSS 20B | Groq | Unassigned | Evaluation of the hosted model and workload validation required |
| GLM-5.3 Flash | Together AI | Unassigned | Evaluation of the hosted model and workload validation required |

All nine models remain unassigned to a quality tier until sufficient task-specific evidence is collected.

## Public Benchmark References

Useful starting points for model evaluation include:

- [LMSYS Chatbot Arena](https://lmarena.ai/)
- [LiveBench](https://livebench.ai/)
- [SWE-bench](https://www.swebench.com/)
- [Artificial Analysis](https://artificialanalysis.ai/)

Official provider documentation and model cards should also be reviewed when available.

Benchmark results should be recorded with the model version, evaluation date, task, and methodology.

## Recommendation Policy

- Respect the user's selected quality requirement.
- Do not recommend an economy model as a frontier replacement without supporting evidence.
- Prefer task-specific benchmark evidence over general model rankings.
- Show users why a model was recommended.
- Clearly label recommendations where evidence is incomplete.
- Allow users to review and change recommendations.
- Do not treat lower API prices as proof of equivalent output quality.

## Current Application Behavior

TokenTuner currently compares models using listed API prices and the user's quality selection.

The application does not yet enforce benchmark-verified model tiers or independently validate output quality across workloads.

Cheaper model suggestions must therefore be treated as cost comparisons, not guaranteed quality-equivalent replacements.

## Limitations and Future Work

- Benchmark scores from different evaluations are not directly interchangeable.
- Provider-reported scores may use different evaluation settings.
- Third-party benchmarks may use different model versions or configurations.
- Hosted models may have provider-specific inference settings.
- No independent TokenTuner workload evaluation has been completed.

Future work should include a repeatable evaluation suite covering representative workloads
