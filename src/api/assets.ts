import { ResultAsync } from "neverthrow";
import type { ApiError } from "./errors";
import { apiRequest } from "./core";
import type {
  AssetListResponseDTO,
  AssetDTO,
} from "@/models/api-dtos";
import type {
  AssetListResponse,
  Asset,
  AssetUpdate,
} from "@/models/models";
import {
  mapAssetListResponse,
  mapAsset,
} from "@/models/mappers";

export function getAssets(
  siteId?: string | null
): ResultAsync<AssetListResponse, ApiError> {
  return apiRequest<AssetListResponseDTO>("/assets", {
    query: siteId ? { site_id: siteId } : undefined,
  }).map(mapAssetListResponse);
}

export function updateAsset(
  assetId: string,
  updateData: AssetUpdate
): ResultAsync<Asset, ApiError> {
  return apiRequest<AssetDTO>(`/assets/${assetId}`, {
    method: "PATCH",
    body: updateData,
  }).map(mapAsset);
}