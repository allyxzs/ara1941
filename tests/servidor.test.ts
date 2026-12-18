import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("health, demo and POST /api/box", async () => {
  const server = criarServidor(0);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try {
    const health = await (await fetch("http://127.0.0.1:" + port + "/api/health")).json() as
      { ok: boolean; agente: string; porta: number };
    assert.deepEqual(health, { ok: true, agente: "ara1941", porta: port });
    const demo = await (await fetch("http://127.0.0.1:" + port + "/api/demo")).json() as
      { box_kg: number; meals_planned: number };
    assert.equal(demo.box_kg, 8);
    assert.equal(demo.meals_planned, 10);
    const res = await fetch("http://127.0.0.1:" + port + "/api/box", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ box_kg: 6, people: 2, days: 4, diet: "vegan", minutes_per_day: 25 }),
    });
    const body = await res.json() as { servings: number };
    assert.equal(body.servings, 33);
  } finally {
    server.close();
  }
});
