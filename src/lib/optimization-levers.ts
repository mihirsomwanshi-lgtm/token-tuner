
export type OptimizationLeverInput = {
  totalInputTokens: number;
  totalOutputTokens: number;
  inputPricePerMillion: number;
  outputPricePerMillion: number;
  repeatedInputShare: number;
  batchEligibleShare: number;
  cacheDiscountRate: number;
  batchDiscountRate: number;
};

export type OptimizationLeverResult = {
  baselineCost: number;
  cachingSavings: number;
  batchSavings: number;
  optimizedCost: number;
};

export function calculateOptimizationLevers(
  input: OptimizationLeverInput
): OptimizationLeverResult {
  const values = Object.values(input);

  if (values.some((value) => !Number.isFinite(value) || value < 0)) {
    throw new Error("All inputs must be valid non-negative numbers.");
  }

  if (
    input.repeatedInputShare > 100 ||
    input.batchEligibleShare > 100 ||
    input.cacheDiscountRate > 100 ||
    input.batchDiscountRate > 100
  ) {
    throw new Error("Percentages must not exceed 100.");
  }

  const inputCost =
    (input.totalInputTokens / 1_000_000) *
    input.inputPricePerMillion;

  const outputCost =
    (input.totalOutputTokens / 1_000_000) *
    input.outputPricePerMillion;

  const baselineCost = inputCost + outputCost;

  // Split traffic into separate batch and non-batch groups.
  const nonBatchShare = 1 - input.batchEligibleShare / 100;

  // Caching applies only to repeated input tokens in non-batch traffic.
  const cachingSavings =
    inputCost *
    nonBatchShare *
    (input.repeatedInputShare / 100) *
    (input.cacheDiscountRate / 100);

  // Batch discount applies only to batch-eligible traffic.
  const batchSavings =
    baselineCost *
    (input.batchEligibleShare / 100) *
    (input.batchDiscountRate / 100);

  const optimizedCost = Math.max(
    0,
    baselineCost - cachingSavings - batchSavings
  );

  return {
    baselineCost: Number(baselineCost.toFixed(2)),
    cachingSavings: Number(cachingSavings.toFixed(2)),
    batchSavings: Number(batchSavings.toFixed(2)),
    optimizedCost: Number(optimizedCost.toFixed(2)),
  };
}
