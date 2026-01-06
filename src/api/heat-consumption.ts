import type { DateTime } from 'luxon'
import type { ResultAsync } from 'neverthrow'
import type { ApiError } from './errors'
import type {
    HeatConsumptionForecastResponseDTO,
    HeatConsumptionResponseDTO,
} from '@/models/api-dtos'
import type {
    HeatConsumptionForecastResponse,
    HeatConsumptionResponse,
} from '@/models/models'
import {
    mapHeatConsumptionForecastResponse,
    mapHeatConsumptionResponse,
} from '@/models/mappers'
import { apiRequest } from './core'

export function getHeatConsumption(
    assetId: string,
    startTime: DateTime | null,
    endTime: DateTime | null,
): ResultAsync<HeatConsumptionResponse, ApiError> {
    return apiRequest<HeatConsumptionResponseDTO>(
        `/assets/${assetId}/heat-consumption`,
        {
            query: {
                start_time: startTime?.toISO(),
                end_time: endTime?.toISO(),
            },
        },
    ).map(mapHeatConsumptionResponse)
}

export function getHeatConsumptionForecast(
    assetId: string,
): ResultAsync<HeatConsumptionForecastResponse, ApiError> {
    return apiRequest<HeatConsumptionForecastResponseDTO>(
        `/assets/${assetId}/heat-consumption/forecast`,
    ).map(mapHeatConsumptionForecastResponse)
}
