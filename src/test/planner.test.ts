import { describe, expect, it } from "vitest";
import { completionPercent, nextStatus, pickRoast, type Goal } from "@/lib/planner";

const goal = (status: Goal["status"]): Goal => ({
  id: status,
  title: "x",
  category: "Health",
  status,
});

describe("planner rules", () => {
  it("counts only finished goals towards progress", () => {
    expect(completionPercent([goal("done"), goal("doing"), goal("idea"), goal("idea")])).toBe(25);
    expect(completionPercent([])).toBe(0);
  });

  it("moves a goal idea -> in progress -> done -> idea", () => {
    expect(nextStatus("idea")).toBe("doing");
    expect(nextStatus("doing")).toBe("done");
    expect(nextStatus("done")).toBe("idea");
  });

  it("gives a roast with encouragement, and a different one on the next tap", () => {
    const g = { title: "Run more", category: "Health" as const };
    const first = pickRoast(g, 0);
    expect(first.roast.length).toBeGreaterThan(0);
    expect(first.pep.length).toBeGreaterThan(0);
    expect(pickRoast(g, 1).roast).not.toBe(first.roast);
  });
});
