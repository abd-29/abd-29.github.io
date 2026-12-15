import { test } from "node:test";
import assert from "node:assert/strict";
import { projects, filterProjects } from "../src/data/projects.ts";

test("nine unique project routes", () => {
  assert.equal(projects.length, 9);
  assert.equal(new Set(projects.map(p => p.slug)).size, 9);
});
test("all projects are visible by default", () => {
  assert.deepEqual(filterProjects("All"), projects);
});
test("category filtering", () => {
  const results = filterProjects("Data Engineering");
  assert.equal(results.length, 3);
  assert.ok(results.every(p => p.category === "Data Engineering"));
});
test("private repository is marked", () => {
  assert.equal(projects.find(p => p.slug === "footdata")?.private, true);
});
