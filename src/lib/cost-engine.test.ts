
import { describe, it, expect } from "vitest";
import { calculateMonthlyCost } from "./cost-engine";

describe("calculateMonthlyCost", () => {
  it("calculates input and output token costs", () => {
    const result = calculateMonthlyCost({
      monthlyRequests: 10000,
      averageInputTokens: 1000,
      averageOutputTokens: 500,
      pricing: {
        inputPerMillionUsd: 2,
        outputPerMillionUsd: 8,
      },
    });

    // Input: $20, output: $40
    expect(result).toBeCloseTo(60);
  });

  it("returns zero when there are no requests", () => {
    const result = calculateMonthlyCost({
      monthlyRequests: 0,
      averageInputTokens: 1000,
      averageOutputTokens: 500,
      pricing: {
        inputPerMillionUsd: 2,
        outputPerMillionUsd: 8,
      },
    });

    expect(result).toBe(0);
  });

  it("rejects negative values", () => {
    expect(() =>
      calculateMonthlyCost({
        monthlyRequests: -100,
        averageInputTokens: 1000,
        averageOutputTokens: 500,
        pricing: {
          inputPerMillionUsd: 2,
          outputPerMillionUsd: 8,
        },
      })
    ).toThrow();
  });

  it("rejects invalid pricing", () => {
    expect(() =>
      calculateMonthlyCost({
        monthlyRequests: 1000,
        averageInputTokens: 1000,
        averageOutputTokens: 500,
        pricing: {
          inputPerMillionUsd: -2,
          outputPerMillionUsd: 8,
        },
      })
    ).toThrow();
  });


  it("calculates input-only workload costs correctly", () => {
    const result = calculateMonthlyCost({
      monthlyRequests: 1000,
      averageInputTokens: 2000,
      averageOutputTokens: 0,
      pricing: {
        inputPerMillionUsd: 3,
        outputPerMillionUsd: 10,
      },
    });

    // 1,000 × 2,000 input tokens × $3 per million = $6
    expect(result).toBeCloseTo(6);
  });

});
