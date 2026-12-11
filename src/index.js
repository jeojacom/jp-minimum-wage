import { wages } from "./data.js";

export function getMinimumWage(code, date) {
  return wages[code]?.findLast((data) => data.startDate <= date);
}
