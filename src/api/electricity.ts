import type { DateTime } from 'luxon'
import type { ResultAsync } from 'neverthrow'
import type { ApiError } from './errors'
import type { ElectricityPriceResponseDTO } from '@/models/api-dtos'
import type { ElectricityPriceResponse } from '@/models/models'
import { mapElectricityPriceResponse } from '@/models/mappers'
import { apiRequest } from './core'

export function getElectricityPrices(
    startTime: DateTime | null,
    endTime: DateTime | null,
): ResultAsync<ElectricityPriceResponse, ApiError> {
    return apiRequest<ElectricityPriceResponseDTO>('/electricity-prices', {
        query: {
            start_time: startTime ? startTime.toISO() : undefined,
            end_time: endTime ? endTime.toISO() : undefined,
        },
    }).map(mapElectricityPriceResponse)
}
