# Model Tiers and Recommendation Rules

## Purpose

TokenTuner uses model tiers to help users identify lower-cost models that may be suitable for their workloads.

A lower API price does not automatically mean a model is a suitable replacement. Recommendations must consider task type, quality requirements, and available evaluation evidence.

## Quality tiers

| Tier | Meaning | Recommendation rule |
|---|---|---|
| Frontier | Models intended for demanding reasoning, complex coding, and high-quality outputs. | Only recommend alternatives with supporting evidence for the relevant task. |
| Balanced | Models intended to balance output quality, capability, and cost. | Consider for common workloads when task-specific evidence supports the choice. |
| Economy | Lower-cost models intended for simpler or well-defined tasks. | Consider for classification, extraction, and other tasks where quality can be validated. |

## Workload-specific considerations

| Workload | What should be evaluated |
|---|---|
| Chat | Response quality, instruction following, and consistency |
| Classification / extraction | Accuracy, structured output, and error rate |
| Summarisation | Factual consistency and coverage |
| Code generation | Code correctness and relevant coding benchmarks |
| RAG / Q&A | Grounded answers and retrieval-based accuracy |
| Agentic / multi-step | Tool use, planning, and task completion |

## Evidence requirements

Before assigning a model to a quality tier, collect:

1. Official model documentation.
2. Relevant public benchmark results.
3. Provider pricing documentation.
4. Benchmark date and evaluation methodology.
5. Any limitations that affect the intended workload.

Useful benchmark sources include:

- [LMSYS Chatbot Arena](https://lmarena.ai/)
- [LiveBench](https://livebench.ai/)
- [SWE-bench](https://www.swebench.com/)
- [Artificial Analysis](https://artificialanalysis.ai/)

## Current catalogue status

The current TokenTuner pricing catalogue is a prototype.

Model prices are used for cost calculations, but the models have not yet been independently validated against every workload category.

**Important:** No model should be described as an equivalent-quality replacement based on price alone.

## Recommendation policy

- Respect the user's selected quality requirement.
- Do not recommend an economy model as a frontier replacement without supporting evidence.
- Prefer task-specific benchmark evidence over general model rankings.
- Show users why a model was recommended.
- Clearly label recommendations where evidence is incomplete.
- Allow users to review and change recommendations.
