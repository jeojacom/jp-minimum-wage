# jp-minimum-wage

Japan's regional minimum wages (地域別最低賃金) for all 47 prefectures, by date

- Data from FY2002 to FY2026, based on [official MHLW data](#data-source)
- Zero dependencies
- TypeScript types included

## Install

```sh
npm install jp-minimum-wage
```

Requires Node.js 22 or later. ESM only.

## Usage

```js
import { getMinimumWage, meetsMinimumWage } from "jp-minimum-wage";

getMinimumWage("東京都", "2026-10-01");
// { fiscalYear: 2026, wage: 1280, startDate: "2026-10-01" }

meetsMinimumWage(1279, "Tokyo", "2026-09-30"); // true
meetsMinimumWage(1279, "Tokyo", "2026-10-01"); // false
```

## API

### `getMinimumWage(prefecture, date?)`

Returns the record in effect on the date, or `undefined` if there is no data for it.

### `meetsMinimumWage(hourly, prefecture, date?)`

Returns `true` if the hourly wage is at or above the minimum wage on the date.

### Arguments

- `prefecture`: code (`13`), Japanese name (`"東京都"`, `"東京"`) or English name (`"Tokyo"`)
- `date`: `YYYY-MM-DD`, defaults to today in Japan time
- `hourly`: hourly wage in yen

### Errors

- `TypeError`: unknown prefecture
- `RangeError`: invalid date, invalid hourly wage, or no data to compare against

## Data source

Last updated: 2026-12-11 (covers FY2002 to FY2026)

| Source (厚生労働省)                                                                                           | Used for                                        |
| ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| [平成14年度から令和8年度までの地域別最低賃金改定状況](https://www.mhlw.go.jp/content/11200000/001756130.xlsx) | All records                                     |
| [令和8年度 地域別最低賃金](https://www.mhlw.go.jp/content/11200000/001753404.pdf)                             | Cross-checking FY2026 wages and effective dates |

The original data was converted to JavaScript.
Industry-specific minimum wages (特定最低賃金) are not included.
This is not legal advice. Check the official announcements before making payroll decisions.

## License

MIT
