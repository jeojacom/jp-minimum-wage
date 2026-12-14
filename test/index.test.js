import { test, mock } from "node:test";
import assert from "node:assert/strict";
import { getMinimumWage } from "../src/index.js";

test("returns the previous wage on the day before a raise", () => {
  assert.equal(getMinimumWage(13, "2026-09-30").wage, 1226);
});

test("returns the new wage on the effective date", () => {
  assert.equal(getMinimumWage(13, "2026-10-01").wage, 1280);
});

test("throws TypeError for an unknown prefecture", () => {
  assert.throws(() => getMinimumWage(99, "2026-10-01"), TypeError);
  assert.throws(() => getMinimumWage("Seoul", "2026-10-01"), TypeError);
});

test("accepts prefecture names", () => {
  for (const input of [13, "東京都", "東京", "Tokyo", "tokyo", " TOKYO "]) {
    assert.equal(getMinimumWage(input, "2026-10-01").wage, 1280, String(input));
  }
});

test("uses today in JST when date is omitted", () => {
  mock.timers.enable({ apis: ["Date"], now: new Date("2026-09-30T15:00:00Z") });
  try {
    assert.equal(getMinimumWage(13).wage, 1280);
  } finally {
    mock.timers.reset();
  }
});

test("throws RangeError for invalid dates", () => {
  for (const date of ["2026-9-30", "2026/10/01", "2026-02-30", "20261001"]) {
    assert.throws(() => getMinimumWage(13, date), RangeError, date);
  }
});
