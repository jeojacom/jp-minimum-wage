import { test } from "node:test";
import assert from "node:assert/strict";
import { wages } from "../src/data.js";

test("has all 47 prefectures", () => {
  assert.equal(Object.keys(wages).length, 47);
});

test("records are sorted by startDate", () => {
  for (const [code, records] of Object.entries(wages)) {
    for (let i = 1; i < records.length; i++) {
      assert.ok(
        records[i - 1].startDate < records[i].startDate,
        `prefecture ${code}`,
      );
    }
  }
});

test("every wage is a positive int", () => {
  for (const records of Object.values(wages)) {
    for (const { wage } of records) {
      assert.ok(Number.isInteger(wage) && wage > 0, `wage ${wage}`);
    }
  }
});
