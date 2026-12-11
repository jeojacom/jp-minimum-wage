import { test } from "node:test";
import assert from "node:assert/strict";
import { getMinimumWage } from "../src/index.js";

test("returns the previous wage on the day before a raise", () => {
  assert.equal(getMinimumWage(13, "2026-09-30").wage, 1226);
});

test("returns the new wage on the effective date", () => {
  assert.equal(getMinimumWage(13, "2026-10-01").wage, 1280);
});

test("returns undefined for an unknown prefecture code", () => {
  assert.equal(getMinimumWage(99, "2026-10-01"), undefined);
});
