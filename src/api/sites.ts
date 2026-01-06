import { ResultAsync } from "neverthrow";
import type { ApiError } from "./errors";
import { apiRequest } from "./core";
import type {
  SiteListResponseDTO,
  SiteDetailResponseDTO,
} from "@/models/api-dtos";
import type {
  SiteListResponse,
  SiteDetailResponse,
} from "@/models/models";
import {
  mapSiteListResponse,
  mapSiteDetailResponse,
} from "@/models/mappers";


export function getSites(): ResultAsync<SiteListResponse, ApiError> {
  return apiRequest<SiteListResponseDTO>("/sites").map(mapSiteListResponse);
}

export function getSiteDetail(
  siteId: string
): ResultAsync<SiteDetailResponse, ApiError> {
  return apiRequest<SiteDetailResponseDTO>(`/sites/${siteId}`).map(
    mapSiteDetailResponse
  );
}