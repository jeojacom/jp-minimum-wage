import { wages } from "./data.js";

// Returns today's date in Japan time (UTC+9) as YYYY-MM-DD
const JST_OFFSET_MS = 9 * 60 * 60 * 1000;

// Returns the minimum wage in effect for the prefecture on the given date (YYYY-MM-DD)
export function getMinimumWage(code, date = todayInJst()) {
  return wages[code]?.findLast((data) => data.startDate <= date);
}

// Returns today's date in Japan time (UTC+9) as YYYY-MM-DD
function todayInJst() {
  return new Date(Date.now() + JST_OFFSET_MS).toISOString().slice(0, 10);
}
