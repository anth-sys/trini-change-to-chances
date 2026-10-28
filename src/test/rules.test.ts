import { describe, expect, it } from "vitest";
import { investedRoundUp, subscriptionPaused, MULTIPLIERS } from "@/lib/demo-data";

describe("RoundUp rules", () => {
  it("multiplies the round-up", () => expect(investedRoundUp(247.35, 10)).toBe(6.5));
  it("skips round-ups below TT$0.05", () => expect(investedRoundUp(49.97, 1)).toBe(0));
  it("offers 1x, 2x, 3x, 10x", () => expect([...MULTIPLIERS]).toEqual([1, 2, 3, 10]));
  it("pauses subscription under TT$50", () => {
    expect(subscriptionPaused(49.99)).toBe(true);
    expect(subscriptionPaused(50)).toBe(false);
  });
});
