export interface MinimumWage {
  fisicalYear: number;
  wage: number;
  startDate: string;
}

export function getMinimumWage(
  prefecture: number | string,
  date?: string,
): MinimumWage | undefined;

export function meetsMinimumWage(
  hourly: number,
  prefecture: number | string,
  date?: string,
): boolean;
