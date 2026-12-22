
export type ModelPrice = {
  id: string;
  provider: string;
  model: string;
  inputPerMillionUsd: number;
  outputPerMillionUsd: number;
  source: string;
  pricingNote: string;
  checkedAt: string;
};

export const MODEL_PRICING: ModelPrice[] = [
  {
    id: "openai-gpt-5.4-mini",
    provider: "OpenAI",
    model: "GPT-5.4 mini",
    inputPerMillionUsd: 0.75,
    outputPerMillionUsd: 4.5,
    source: "https://developers.openai.com/api/docs/pricing",
    pricingNote: "Standard pricing; verify before production use.",
    checkedAt: "2026-12-20",
  },
  {
    id: "anthropic-sonnet-5",
    provider: "Anthropic",
    model: "Claude Sonnet 5",
    inputPerMillionUsd: 2,
    outputPerMillionUsd: 10,
    source: "https://www.anthropic.com/news/claude-sonnet-5",
    pricingNote: "Published permanent standard pricing.",
    checkedAt: "2026-12-20",
  },
  {
    id: "anthropic-haiku-4.5",
    provider: "Anthropic",
    model: "Claude Haiku 4.5",
    inputPerMillionUsd: 1.0,
    outputPerMillionUsd: 5.0,
    source: "https://assets.claude.com/5633dc848caa431115468f31c7085d695bbfb9cc.pdf",
    pricingNote: "Standard global API pricing; batch pricing is lower.",
    checkedAt: "2026-12-20",
  },
  {
    id: "deepseek-flash",
    provider: "DeepSeek",
    model: "DeepSeek V4.1 Flash 1214",
    inputPerMillionUsd: 0.30,
    outputPerMillionUsd: 1.20,
    source: "https://api-docs.deepseek.com/quick_start/pricing/",
    pricingNote: "Peak rates used; off-peak rates are lower.",
    checkedAt: "2026-12-20",
  },
  {
    id: "deepseek-v4-pro",
    provider: "DeepSeek",
    model: "DeepSeek V4 Pro",
    inputPerMillionUsd: 1.32,
    outputPerMillionUsd: 3.96,
    source: "https://api-docs.deepseek.com/quick_start/pricing/",
    pricingNote: "Peak rates used; off-peak rates are lower.",
    checkedAt: "2026-12-20",
  },
    {
    id: "gemini-3.8-flash",
    provider: "Google Gemini",
    model: "Gemini 3.8 Flash",
    inputPerMillionUsd: 0.75,
    outputPerMillionUsd: 3.75,
    source: "https://ai.google.dev/gemini-api/docs/pricing",
    pricingNote: "Standard paid pricing through Dec 31, 2026; increases Jan 1, 2027.",
    checkedAt: "2026-12-21",
  },
  {
    id: "mistral-small-4",
    provider: "Mistral",
    model: "Mistral Small 4",
    inputPerMillionUsd: 0.15,
    outputPerMillionUsd: 0.60,
    source: "https://docs.mistral.ai/inference/pricing",
    pricingNote: "Standard API pricing.",
    checkedAt: "2026-12-21",
  },
  {
    id: "groq-gpt-oss-20b",
    provider: "Groq",
    model: "GPT-OSS 20B",
    inputPerMillionUsd: 0.17,
    outputPerMillionUsd: 0.36,
    source: "https://console.groq.com/docs/model/openai/gpt-oss-20b",
    pricingNote: "Standard token pricing.",
    checkedAt: "2026-12-21",
  },
  {
    id: "together-glm-5.3-flash",
    provider: "Together AI",
    model: "GLM-5.3 Flash",
    inputPerMillionUsd: 0.15,
    outputPerMillionUsd: 0.50,
    source: "https://www.together.ai/pricing",
    pricingNote: "Standard serverless inference pricing.",
    checkedAt: "2026-12-21",
  },
];
