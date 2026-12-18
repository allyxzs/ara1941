// CSA box planner: fixed contents mix, shelf-life ranking, menu sketch.
export interface BoxInput {
  box_kg: number;
  people: number;
  days: number;
  diet: string;
  minutes_per_day: number;
}

export interface BoxResult {
  box_kg: number;
  servings: number;
  meals_planned: number;
  kg_per_person_day: number;
  use_first: string;
  menu: string;
  leftover_kg: number;
  waste_risk_pct: number;
  warnings: string[];
}

interface BoxItem { name: string; share: number; shelfDays: number; dish: string; }

// Shares sum to 1.00 of the box weight.
const CONTENTS: BoxItem[] = [
  { name: "leafy greens", share: 0.12, shelfDays: 2, dish: "greens and herb stir-fry" },
  { name: "herbs", share: 0.03, shelfDays: 3, dish: "herb omelette or chimichurri" },
  { name: "tomatoes", share: 0.15, shelfDays: 4, dish: "tomato and zucchini pasta sauce" },
  { name: "zucchini", share: 0.10, shelfDays: 5, dish: "zucchini fritters" },
  { name: "peppers", share: 0.10, shelfDays: 6, dish: "stuffed peppers" },
  { name: "cabbage", share: 0.12, shelfDays: 10, dish: "cabbage slaw and soup" },
  { name: "carrots", share: 0.12, shelfDays: 14, dish: "roasted carrots with herbs" },
  { name: "onions", share: 0.08, shelfDays: 21, dish: "caramelised onion tart" },
  { name: "potatoes", share: 0.18, shelfDays: 21, dish: "potato and cabbage bake" },
];

export const SHELF_SERIES = CONTENTS.map((c) => ({ label: c.name, value: c.shelfDays }));

const SERVING_KG = 0.18; // vegetable serving per person per meal

export function demoInput(): BoxInput {
  return { box_kg: 8, people: 2, days: 5, diet: "vegetarian", minutes_per_day: 35 };
}

function round1(v: number): number { return Math.round(v * 10) / 10; }
function round2(v: number): number { return Math.round(v * 100) / 100; }

export function planBox(input: BoxInput): BoxResult {
  if (!["omnivore", "vegetarian", "vegan"].includes(input.diet))
    throw new Error("unknown diet: " + input.diet);
  if (!(input.box_kg > 0 && input.box_kg <= 100)) throw new Error("box_kg must be in (0, 100]");
  if (!(input.people >= 1 && input.people <= 50)) throw new Error("people must be in [1, 50]");
  if (!(input.days >= 1 && input.days <= 31)) throw new Error("days must be in [1, 31]");
  if (!(input.minutes_per_day >= 5 && input.minutes_per_day <= 600))
    throw new Error("minutes_per_day must be in [5, 600]");

  const byShelf = [...CONTENTS].sort((a, b) => a.shelfDays - b.shelfDays);
  const servings = Math.floor(input.box_kg / SERVING_KG);
  const mealsByBox = Math.floor(servings / input.people);
  const mealsPlanned = Math.min(input.days * 2, mealsByBox);
  const usedKg = mealsPlanned * input.people * SERVING_KG;
  const leftover = Math.max(0, input.box_kg - usedKg);
  const useFirst = byShelf.filter((c) => c.shelfDays <= 4).map((c) => c.name).join(", ");

  const menuDays = Math.min(input.days, 7);
  const menu: string[] = [];
  for (let d = 0; d < menuDays; d++) {
    const a = byShelf[(d * 2) % byShelf.length];
    const b = byShelf[(d * 2 + 1) % byShelf.length];
    menu.push("Day " + (d + 1) + ": " + a.dish + " + " + b.dish);
  }

  const warnings: string[] = ["use_greens_first"];
  if (input.days > 5) warnings.push("freeze_herbs");
  if (leftover > input.box_kg * 0.25) warnings.push("box_too_big");
  if (input.minutes_per_day < 25) warnings.push("quick_meals");
  if (input.diet !== "omnivore") warnings.push("add_protein");

  return {
    box_kg: input.box_kg,
    servings,
    meals_planned: mealsPlanned,
    kg_per_person_day: round2(input.box_kg / (input.people * input.days)),
    use_first: useFirst,
    menu: menu.join(" | "),
    leftover_kg: round1(leftover),
    waste_risk_pct: round1((leftover / input.box_kg) * 100),
    warnings,
  };
}
