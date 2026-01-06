import { ResultAsync } from "neverthrow";
import { DateTime } from "luxon";
import type { ApiError } from "./errors";
import { apiRequest } from "./core";
import type {
  HeatConsumptionResponseDTO,
  HeatConsumptionForecastResponseDTO,
} from "@/models/api-dtos";
import type {
  HeatConsumptionResponse,
  HeatConsumptionForecastResponse,
} from "@/models/models";
import {
  mapHeatConsumptionResponse,
  mapHeatConsumptionForecastResponse,
} from "@/models/mappers";


export function getHeatConsumption(
  assetId: string,
  startTime: DateTime | null,
  endTime: DateTime | null
): ResultAsync<HeatConsumptionResponse, ApiError> {
  return apiRequest<HeatConsumptionResponseDTO>(
    `/assets/${assetId}/heat-consumption`,
    {
      query: {
        start_time: startTime?.toISO(),
        end_time: endTime?.toISO(),
      },
    }
  ).map(mapHeatConsumptionResponse);
}


export function getHeatConsumptionForecast(
  assetId: string
): ResultAsync<HeatConsumptionForecastResponse, ApiError> {
  return apiRequest<HeatConsumptionForecastResponseDTO>(
    `/assets/${assetId}/heat-consumption/forecast`
  ).map(mapHeatConsumptionForecastResponse);
}