import { wages } from "./data.js";
import { findPrefecture } from "./prefectures.js";

// Japan Standard Time is UTC+9
const JST_OFFSET_MS = 9 * 60 * 60 * 1000;

// Returns the minimum wage in effect for the prefecture on the given date (YYYY-MM-DD)
export function getMinimumWage(prefecture, date = todayInJst()) {
  assertDate(date);
  const found = findPrefecture(prefecture);
  if (!found) throw new TypeError(`Unknown prefecture: ${prefecture}`);
  return wages[found.code].findLast((data) => data.startDate <= date);
}

// Returns true if the hourly wage is at or above the minimum wage on the given date
export function meetsMinimumWage(hourly, prefecture, date = todayInJst()) {
  if (!Number.isFinite(hourly))
    throw new RangeError(`Invalid hourly wage: ${hourly}`);
  const minimum = getMinimumWage(prefecture, date);
  if (!minimum) throw new RangeError(`No minimum wage data on ${date}`);
  return hourly >= minimum.wage;
}

// Returns today's date in Japan time (UTC+9) as YYYY-MM-DD
function todayInJst() {
  return new Date(Date.now() + JST_OFFSET_MS).toISOString().slice(0, 10);
}

// Throws RangeError unless the value is a real date in YYYY-MM-DD format
function assertDate(date) {
  const isFormatted =
    typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date);
  if (!isFormatted || new Date(date).toISOString().slice(0, 10) !== date) {
    throw new RangeError(`Invalid date: ${date}`);
  }
}
