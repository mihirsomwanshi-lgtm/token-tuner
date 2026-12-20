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


## Current Model Catalogue and Evidence Status

The following models are included in TokenTuner's current pricing catalogue.

| Model | Provider | Proposed tier | Evidence status |
|---|---|---|---|
| GPT-5.4 mini | OpenAI | Unassigned | Task-specific comparison required |
| Claude Sonnet 5 | Anthropic | Unassigned | Official system card contains benchmark evaluations |
| Claude Haiku 4.5 | Anthropic | Unassigned | Public benchmark results available; workload testing required |
| DeepSeek V4.1 Flash | DeepSeek | Unassigned | Public benchmark comparisons available; workload testing required |
| DeepSeek V4 Pro | DeepSeek | Unassigned | Independent workload validation required |

### Public benchmark references

- Claude Sonnet 5: [Official Anthropic System Card](https://assets.claude.com/d9bb04416ffe1352af84721476c1fa9994c07fde.pdf)
- Claude Haiku 4.5: [Benchmark Almanac](https://www.benchmarkalmanac.com/models/claude-haiku-4-5/)
- DeepSeek V4.1 Flash: [Public benchmark research](https://arxiv.org/) and [DeepSeek documentation](https://api-docs.deepseek.com/)

### Limitations

- Benchmark scores from different evaluations are not directly interchangeable.
- Provider-reported scores may use different evaluation settings.
- Third-party benchmarks may use different model versions or configurations.
- No independent TokenTuner workload evaluation has been completed.
- Therefore, all five models remain unassigned to a quality tier until sufficient task-specific evidence is collected.

### Current application behavior

TokenTuner currently compares models using listed API prices and the user's quality selection. It does not yet enforce benchmark-verified model tiers.

Cheaper model suggestions must be treated as cost comparisons, not guaranteed quality-equivalent replacements.