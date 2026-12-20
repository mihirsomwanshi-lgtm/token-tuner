
import { describe, it, expect } from "vitest";
import { optimizeWorkload } from "./optimizer";

describe("optimizeWorkload", () => {
  it("compares current and alternative model costs", () => {
    const result = optimizeWorkload({
      monthlyRequests: 10000,
      averageInputTokens: 1000,
      averageOutputTokens: 500,
      currentModelId: "anthropic-sonnet-5",
      cacheShare: 0,
      batchShare: 0,
      task: "Chat",
      quality: "Good enough",
    });

    expect(result.currentMonthlyCost).toBeGreaterThan(0);
    expect(result.optimizedMonthlyCost).toBeGreaterThanOrEqual(0);
    expect(result.optimizedMonthlyCost).toBeLessThanOrEqual(
      result.currentMonthlyCost
    );
    expect(result.monthlySavings).toBeGreaterThanOrEqual(0);
    expect(result.annualSavings).toBeCloseTo(
      result.monthlySavings * 12
    );
  });

  it("rejects percentages above 100", () => {
    expect(() =>
      optimizeWorkload({
        monthlyRequests: 10000,
        averageInputTokens: 1000,
        averageOutputTokens: 500,
        currentModelId: "anthropic-sonnet-5",
        cacheShare: 120,
        batchShare: 0,
        task: "Chat",
        quality: "Good enough",
      })
    ).toThrow();
  });

  it("rejects unknown model IDs", () => {
    expect(() =>
      optimizeWorkload({
        monthlyRequests: 10000,
        averageInputTokens: 1000,
        averageOutputTokens: 500,
        currentModelId: "unknown-model",
        cacheShare: 0,
        batchShare: 0,
        task: "Chat",
        quality: "Good enough",
      })
    ).toThrow();
  });

  it("never recommends a more expensive model", () => {
    const result = optimizeWorkload({
      monthlyRequests: 10000,
      averageInputTokens: 1000,
      averageOutputTokens: 500,
      currentModelId: "deepseek-flash",
      cacheShare: 0,
      batchShare: 0,
      task: "Chat",
      quality: "Good enough",
    });

    expect(result.recommendedModel).toBe("DeepSeek V4.1 Flash");
    expect(result.optimizedMonthlyCost).toBe(
      result.currentMonthlyCost
    );
    expect(result.monthlySavings).toBe(0);
  });
});
