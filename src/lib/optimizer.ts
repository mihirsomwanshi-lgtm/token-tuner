
import { calculateMonthlyCost } from "./cost-engine";
import { MODEL_PRICING } from "./model-pricing";
import { calculateOptimizationLevers } from "./optimization-levers";

export type OptimizationInput = {
  monthlyRequests: number;
  averageInputTokens: number;
  averageOutputTokens: number;
  currentModelId: string;
  cacheShare: number;
  batchShare: number;
  task: string;
  quality: string;
};

export type OptimizationResult = {
  currentModel: string;
  currentMonthlyCost: number;
  recommendedModel: string;
  modelSwitchSavings: number;
  cachingSavings: number;
  batchSavings: number;
  optimizedMonthlyCost: number;
  monthlySavings: number;
  annualSavings: number;
  message: string;
};

export function optimizeWorkload(
  input: OptimizationInput
): OptimizationResult {
  const percentages = [input.cacheShare, input.batchShare];

  if (
    percentages.some(
      (value) => !Number.isFinite(value) || value < 0 || value > 100
    )
  ) {
    throw new Error("Percentages must be between 0 and 100.");
  }

  const currentModel = MODEL_PRICING.find(
    (model) => model.id === input.currentModelId
  );

  if (!currentModel) {
    throw new Error("Current model was not found.");
  }

  const common = {
    monthlyRequests: input.monthlyRequests,
    averageInputTokens: input.averageInputTokens,
    averageOutputTokens: input.averageOutputTokens,
  };

  const currentMonthlyCost = calculateMonthlyCost({
    ...common,
    pricing: currentModel,
  });

  // Keep the current model when frontier quality is required.
  let recommendedModel = currentModel;
  let message =
    "Your current model is retained because frontier quality is required.";

  if (input.quality !== "Must stay frontier") {
    const alternatives = MODEL_PRICING.filter((model) => {
      if (model.id === currentModel.id) return false;

      const alternativeCost = calculateMonthlyCost({
        ...common,
        pricing: model,
      });

      return alternativeCost < currentMonthlyCost;
    });

    if (alternatives.length > 0) {
      recommendedModel = alternatives.reduce((best, model) => {
        const modelCost = calculateMonthlyCost({
          ...common,
          pricing: model,
        });

        const bestCost = calculateMonthlyCost({
          ...common,
          pricing: best,
        });

        return modelCost < bestCost ? model : best;
      });

      message =
        "Cheaper listed-price model selected. Quality equivalence has not been verified.";
    } else {
      message =
        "Your current model is already the cheapest listed option.";
    }
  }

  const modelSwitchCost = calculateMonthlyCost({
    ...common,
    pricing: recommendedModel,
  });

  const modelSwitchSavings = Math.max(
    0,
    currentMonthlyCost - modelSwitchCost
  );

  // Prototype assumptions: 50% caching and batch discounts.
  // Replace these with documented provider-specific rates later.
  const selectedLevers = calculateOptimizationLevers({
    totalInputTokens:
      input.monthlyRequests * input.averageInputTokens,
    totalOutputTokens:
      input.monthlyRequests * input.averageOutputTokens,
    inputPricePerMillion: recommendedModel.inputPerMillionUsd,
    outputPricePerMillion: recommendedModel.outputPerMillionUsd,
    repeatedInputShare: input.cacheShare,
    batchEligibleShare: input.batchShare,
    cacheDiscountRate: 50,
    batchDiscountRate: 50,
  });

  const optimizedMonthlyCost = selectedLevers.optimizedCost;

  const monthlySavings = Math.max(
    0,
    currentMonthlyCost - optimizedMonthlyCost
  );

  return {
    currentModel: currentModel.model,
    currentMonthlyCost: Number(currentMonthlyCost.toFixed(2)),
    recommendedModel: recommendedModel.model,
    modelSwitchSavings: Number(modelSwitchSavings.toFixed(2)),
    cachingSavings: selectedLevers.cachingSavings,
    batchSavings: selectedLevers.batchSavings,
    optimizedMonthlyCost,
    monthlySavings: Number(monthlySavings.toFixed(2)),
    annualSavings: Number((monthlySavings * 12).toFixed(2)),
    message:
      message +
      " Caching and batch estimates use prototype discount assumptions.",
  };
}
