// 都道府県 코드 → 발효일 순서의 기록
const wages = {
  5: [
    // 秋田
    { fiscalYear: 2025, wage: 1031, startDate: "2026-03-31" },
    { fiscalYear: 2026, wage: 1090, startDate: "2026-10-14" },
  ],
  13: [
    // 東京
    { fiscalYear: 2025, wage: 1226, startDate: "2025-10-03" },
    { fiscalYear: 2026, wage: 1280, startDate: "2026-10-01" },
  ],
  47: [
    // 沖縄
    { fiscalYear: 2025, wage: 1023, startDate: "2025-12-01" },
    { fiscalYear: 2026, wage: 1086, startDate: "2026-12-02" },
  ],
};

export function getMinimumWage(code, date) {
  return wages[code]?.findLast((data) => data.startDate <= date);
}

console.log(getMinimumWage(13, "2026-01-01")?.wage); // 1226
console.log(getMinimumWage(13, "2026-09-30")?.wage); // 1226
console.log(getMinimumWage(13, "2026-10-01")?.wage); // 1280
console.log(getMinimumWage(5, "2026-01-01")?.wage); // undefined
