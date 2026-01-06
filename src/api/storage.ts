import type { DateTime } from 'luxon'
import type { ResultAsync } from 'neverthrow'
import type { ApiError } from './errors'
import type {
    StorageChargeDischargeResponseDTO,
    StorageStateDTO,
    StorageStateHistoricalDTO,
} from '@/models/api-dtos'
import type {
    StorageChargeDischargeResponse,
    StorageState,
    StorageStateHistorical,
} from '@/models/models'
import {
    mapStorageChargeDischargeResponse,
    mapStorageState,
    mapStorageStateHistorical,
} from '@/models/mappers'
import { apiRequest } from './core'

export function getStorageChargeDischarge(
    assetId: string,
    startTime: DateTime | null,
    endTime: DateTime | null,
): ResultAsync<StorageChargeDischargeResponse, ApiError> {
    return apiRequest<StorageChargeDischargeResponseDTO>(
        `/assets/${assetId}/storage/charge-discharge`,
        {
            query: {
                start_time: startTime?.toISO(),
                end_time: endTime?.toISO(),
            },
        },
    ).map(mapStorageChargeDischargeResponse)
}

export function getPlannedStorageChargeDischarge(
    assetId: string,
    startTime: DateTime | null,
    endTime: DateTime | null,
): ResultAsync<StorageChargeDischargeResponse, ApiError> {
    return apiRequest<StorageChargeDischargeResponseDTO>(
        `/assets/${assetId}/storage/charge-discharge/planned`,
        {
            query: {
                start_time: startTime?.toISO(),
                end_time: endTime?.toISO(),
            },
        },
    ).map(mapStorageChargeDischargeResponse)
}

export function getStorageState(
    assetId: string,
): ResultAsync<StorageState, ApiError> {
    return apiRequest<StorageStateDTO>(
        `/assets/${assetId}/storage/state`,
    ).map(mapStorageState)
}

export function getHistoricalStorageState(
    assetId: string,
    startTime: DateTime | null,
    endTime: DateTime | null,
): ResultAsync<StorageStateHistorical, ApiError> {
    return apiRequest<StorageStateHistoricalDTO>(
        `/assets/${assetId}/storage/state/historical`,
        {
            query: {
                start_time: startTime?.toISO(),
                end_time: endTime?.toISO(),
            },
        },
    ).map(mapStorageStateHistorical)
}
