
export type TokenPricing = {
  inputPerMillionUsd: number;
  outputPerMillionUsd: number;
};

export type CostInput = {
  monthlyRequests: number;
  averageInputTokens: number;
  averageOutputTokens: number;
  pricing: TokenPricing;
};

export function calculateMonthlyCost(input: CostInput): number {
  const values = [
    input.monthlyRequests,
    input.averageInputTokens,
    input.averageOutputTokens,
    input.pricing.inputPerMillionUsd,
    input.pricing.outputPerMillionUsd,
  ];

  if (
    values.some(
      (value) => !Number.isFinite(value) || value < 0
    )
  ) {
    throw new Error("All cost inputs must be valid non-negative numbers.");
  }

  const totalInputTokens =
    input.monthlyRequests * input.averageInputTokens;

  const totalOutputTokens =
    input.monthlyRequests * input.averageOutputTokens;

  const inputCost =
    (totalInputTokens / 1_000_000) *
    input.pricing.inputPerMillionUsd;

  const outputCost =
    (totalOutputTokens / 1_000_000) *
    input.pricing.outputPerMillionUsd;

  return inputCost + outputCost;
}
