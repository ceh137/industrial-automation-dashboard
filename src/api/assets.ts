import type { ResultAsync } from 'neverthrow'
import type { ApiError } from './errors'
import type {
    AssetDTO,
    AssetListResponseDTO,
} from '@/models/api-dtos'
import type {
    Asset,
    AssetListResponse,
    AssetUpdate,
} from '@/models/models'
import {
    mapAsset,
    mapAssetListResponse,
} from '@/models/mappers'
import { apiRequest } from './core'

export function getAssets(
    siteId?: string | null,
): ResultAsync<AssetListResponse, ApiError> {
    return apiRequest<AssetListResponseDTO>('/assets', {
        query: siteId ? { site_id: siteId } : undefined,
    }).map(mapAssetListResponse)
}

export function updateAsset(
    assetId: string,
    updateData: AssetUpdate,
): ResultAsync<Asset, ApiError> {
    return apiRequest<AssetDTO>(`/assets/${assetId}`, {
        method: 'PATCH',
        body: updateData,
    }).map(mapAsset)
}
