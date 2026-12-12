export type CategoryId = "zhaiTen" | "zhaiShuo" | "zhaiGuanYin";

export interface CalendarCategory {
  id: CategoryId;
  name: string;
  chineseName: string;
  shortName: string;
  dateEndpoint: string;
  icalEndpoint: string;
  colorClass: string;
}

export const CALENDAR_CATEGORIES: readonly CalendarCategory[] = [
  {
    id: "zhaiTen",
    name: "Zhai Ten",
    chineseName: "十斋日",
    shortName: "Ten",
    dateEndpoint: "Foto_ZhaiTen",
    icalEndpoint: "Foto_ZhaiTeniCal",
    colorClass: "event-ten",
  },
  {
    id: "zhaiShuo",
    name: "Shuo-Wang",
    chineseName: "朔望斋日",
    shortName: "Shuo",
    dateEndpoint: "Foto_ZhaiShuo",
    icalEndpoint: "Foto_ZhaiShuoiCal",
    colorClass: "event-shuo",
  },
  {
    id: "zhaiGuanYin",
    name: "Guan Yin",
    chineseName: "观音斋日",
    shortName: "Guan Yin",
    dateEndpoint: "Foto_ZhaiGuanYin",
    icalEndpoint: "Foto_ZhaiGuanYiniCal",
    colorClass: "event-guan-yin",
  },
];

const DEFAULT_API_BASE_URL = "http://localhost:5012";

function getApiBaseUrl(): string {
  const configuredUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  return (configuredUrl || DEFAULT_API_BASE_URL).replace(/\/+$/, "");
}

function readProperty(
  value: Record<string, unknown>,
  camelCase: string,
  pascalCase: string,
): unknown {
  return value[camelCase] ?? value[pascalCase];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function getJson(url: string, signal?: AbortSignal): Promise<unknown> {
  const response = await fetch(url, { cache: "no-store", signal });
  if (!response.ok) {
    throw new Error(`The calendar API returned HTTP ${response.status}.`);
  }
  return response.json();
}

export async function fetchLunarDate(signal?: AbortSignal): Promise<string> {
  const result = await getJson(`${getApiBaseUrl()}/LunarCal/LunarDate`, signal);
  if (!isRecord(result)) {
    throw new Error("The lunar date response was not in the expected format.");
  }

  const value = readProperty(result, "value", "Value");
  if (typeof value !== "string" || value.length === 0) {
    throw new Error("The lunar date response did not contain a date.");
  }
  return value;
}

export async function fetchCategoryDates(
  category: CalendarCategory,
  year: number,
  signal?: AbortSignal,
): Promise<string[]> {
  const url = `${getApiBaseUrl()}/LunarCal/${category.dateEndpoint}?year=${year}`;
  const result = await getJson(url, signal);
  if (!isRecord(result)) {
    throw new Error(`The ${category.name} response was not in the expected format.`);
  }

  const dates = readProperty(result, "dates", "Dates");
  if (
    !Array.isArray(dates) ||
    !dates.every(
      (date) => typeof date === "string" && /^\d{4}-\d{2}-\d{2}/.test(date),
    )
  ) {
    throw new Error(`The ${category.name} response did not contain valid dates.`);
  }
  return dates.map((date) => date.slice(0, 10));
}

export function getIcalUrl(category: CalendarCategory, year: number): string {
  return `${getApiBaseUrl()}/LunarCal/${category.icalEndpoint}?year=${year}`;
}
