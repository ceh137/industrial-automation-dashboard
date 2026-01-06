import { ResultAsync } from "neverthrow";
import { DateTime } from "luxon";
import type { ApiError } from "./errors";
import { apiRequest } from "./core";
import type {
  HeatProductionCurrentDTO,
  HeatProductionHistoricalDTO,
  HeatProductionPlannedDTO,
} from "@/models/api-dtos";
import type {
  HeatProductionCurrent,
  HeatProductionHistorical,
  HeatProductionPlanned,
} from "@/models/models";
import {
  mapHeatProductionCurrent,
  mapHeatProductionHistorical,
  mapHeatProductionPlanned,
} from "@/models/mappers";


export function getCurrentHeatProduction(
  assetId: string
): ResultAsync<HeatProductionCurrent, ApiError> {
  return apiRequest<HeatProductionCurrentDTO>(
    `/assets/${assetId}/heat-production/current`
  ).map(mapHeatProductionCurrent);
}

export function getHistoricalHeatProduction(
  assetId: string,
  startTime: DateTime | null,
  endTime: DateTime | null
): ResultAsync<HeatProductionHistorical, ApiError> {
  return apiRequest<HeatProductionHistoricalDTO>(
    `/assets/${assetId}/heat-production/historical`,
    {
      query: {
        start_time: startTime?.toISO(),
        end_time: endTime?.toISO(),
      },
    }
  ).map(mapHeatProductionHistorical);
}


export function getPlannedHeatProduction(
  assetId: string,
  startTime: DateTime | null,
  endTime: DateTime | null
): ResultAsync<HeatProductionPlanned, ApiError> {
  return apiRequest<HeatProductionPlannedDTO>(
    `/assets/${assetId}/heat-production/planned`,
    {
      query: {
        start_time: startTime?.toISO(),
        end_time: endTime?.toISO(),
      },
    }
  ).map(mapHeatProductionPlanned);
}