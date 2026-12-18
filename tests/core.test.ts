import { test } from "node:test";
import assert from "node:assert/strict";
import { planBox, demoInput } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo box: servings, meals and use-first order", () => {
  const r = planBox(demoInput());
  assert.equal(r.servings, 44); // floor(8 / 0.18)
  assert.equal(r.meals_planned, 10); // 5 days x 2, box allows 22
  assert.ok(r.use_first.startsWith("leafy greens"));
  assert.ok(r.menu.includes("Day 1:"));
  assert.ok(r.warnings.includes("use_greens_first"));
  assert.ok(r.warnings.includes("add_protein")); // vegetarian demo
});

test("big box flags waste; vegan quick plan warns", () => {
  const r = planBox({ box_kg: 20, people: 1, days: 3, diet: "vegan", minutes_per_day: 15 });
  assert.ok(r.waste_risk_pct > 25);
  assert.ok(r.warnings.includes("box_too_big"));
  assert.ok(r.warnings.includes("quick_meals"));
  assert.ok(r.warnings.includes("add_protein"));
});

test("validation and grafico determinism", () => {
  assert.throws(() => planBox({ box_kg: 0, people: 2, days: 5, diet: "vegan", minutes_per_day: 30 }));
  assert.throws(() => planBox({ box_kg: 8, people: 2, days: 5, diet: "keto", minutes_per_day: 30 }));
  assert.throws(() => planBox({ box_kg: 8, people: 2, days: 0, diet: "vegan", minutes_per_day: 30 }));
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("leafy greens"));
});
