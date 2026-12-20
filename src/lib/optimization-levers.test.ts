
import { describe, it, expect } from "vitest";
import { calculateOptimizationLevers } from "./optimization-levers";

describe("calculateOptimizationLevers", () => {
  const sampleInput = {
    totalInputTokens: 10_000_000,
    totalOutputTokens: 5_000_000,
    inputPricePerMillion: 2,
    outputPricePerMillion: 8,
    repeatedInputShare: 50,
    batchEligibleShare: 20,
    cacheDiscountRate: 50,
    batchDiscountRate: 50,
  };

  it("calculates baseline cost correctly", () => {
    const result = calculateOptimizationLevers({
      ...sampleInput,
      repeatedInputShare: 0,
      batchEligibleShare: 0,
    });

    expect(result.baselineCost).toBe(60);
    expect(result.optimizedCost).toBe(60);
  });

  it("calculates caching savings", () => {
    const result = calculateOptimizationLevers({
      ...sampleInput,
      batchEligibleShare: 0,
    });

    expect(result.cachingSavings).toBe(5);
    expect(result.optimizedCost).toBe(55);
  });

  it("calculates batch savings after caching", () => {
    const result = calculateOptimizationLevers(sampleInput);

   expect(result.cachingSavings).toBe(4);
expect(result.batchSavings).toBe(6)
expect(result.optimizedCost).toBe(50)
  });

  it("rejects percentages above 100", () => {
    expect(() =>
      calculateOptimizationLevers({
        ...sampleInput,
        repeatedInputShare: 120,
      })
    ).toThrow();
  });

  it("rejects negative values", () => {
    expect(() =>
      calculateOptimizationLevers({
        ...sampleInput,
        totalInputTokens: -100,
      })
    ).toThrow();
  });
});
