import { formatInTimeZone } from "date-fns-tz";
import {
  createSearchParamsCache,
  parseAsString,
  parseAsStringLiteral,
} from "nuqs/server";

const hoy = formatInTimeZone(new Date(), "America/Havana", "yyyy-MM-dd");

export const cirugiasSearchParams = {
  date: parseAsString.withDefault(hoy),
  type: parseAsStringLiteral(["agenda", "mes"] as const).withDefault("agenda"),
};

export const searchParamsCache = createSearchParamsCache(cirugiasSearchParams);
