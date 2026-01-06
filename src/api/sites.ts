import type { ResultAsync } from 'neverthrow'
import type { ApiError } from './errors'
import type {
    SiteDetailResponseDTO,
    SiteListResponseDTO,
} from '@/models/api-dtos'
import type {
    SiteDetailResponse,
    SiteListResponse,
} from '@/models/models'
import {
    mapSiteDetailResponse,
    mapSiteListResponse,
} from '@/models/mappers'
import { apiRequest } from './core'

export function getSites(): ResultAsync<SiteListResponse, ApiError> {
    return apiRequest<SiteListResponseDTO>('/sites').map(mapSiteListResponse)
}

export function getSiteDetail(
    siteId: string,
): ResultAsync<SiteDetailResponse, ApiError> {
    return apiRequest<SiteDetailResponseDTO>(`/sites/${siteId}`).map(
        mapSiteDetailResponse,
    )
}
