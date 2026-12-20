import { describe, expect, it } from "vitest";
import { intakeSchema } from "./intake-schema";

const validWorkload = {
  name: "Customer support",
  provider: "OpenAI",
  model: "GPT-4o",
  monthlyRequests: 10000,
  averageInputTokens: 1000,
  averageOutputTokens: 500,
  task: "Chat",
  quality: "Good enough",
  repeatedInputShare: 20,
  batchEligibleShare: 10,
};

describe("intakeSchema", () => {
  it("accepts a valid structured workload", () => {
    expect(intakeSchema.safeParse(validWorkload).success).toBe(true);
  });

  it("rejects an unsupported provider", () => {
    const invalidWorkload = {
      ...validWorkload,
      provider: "Unknown",
    };

    expect(intakeSchema.safeParse(invalidWorkload).success).toBe(false);
  });

  it("rejects negative monthly requests", () => {
    const invalidWorkload = {
      ...validWorkload,
      monthlyRequests: -1,
    };

    expect(intakeSchema.safeParse(invalidWorkload).success).toBe(false);
  });

  it("rejects missing required fields", () => {
    const workloadWithoutModel = { ...validWorkload };
delete (workloadWithoutModel as Partial<typeof validWorkload>).model;

    expect(intakeSchema.safeParse(workloadWithoutModel).success).toBe(false);
  });
});