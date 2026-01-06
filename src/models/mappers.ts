/**
 * Mapper functions to convert between DTOs (API wire format) and Domain Models
 */

import type {
    AssetDTO,
    AssetListResponseDTO,
    ElectricityPriceDTO,
    ElectricityPriceResponseDTO,
    HeatConsumptionDTO,
    HeatConsumptionForecastDTO,
    HeatConsumptionForecastResponseDTO,
    HeatConsumptionResponseDTO,
    HeatProductionCurrentDTO,
    HeatProductionDataPointDTO,
    HeatProductionHistoricalDTO,
    HeatProductionPlannedDTO,
    SiteDetailResponseDTO,
    SiteDTO,
    SiteListResponseDTO,
    StorageChargeDischargeDTO,
    StorageChargeDischargeResponseDTO,
    StorageStateDataPointDTO,
    StorageStateDTO,
    StorageStateHistoricalDTO,
} from './api-dtos'
import type {
    Asset,
    AssetListResponse,
    ElectricityPrice,
    ElectricityPriceResponse,
    HeatConsumption,
    HeatConsumptionForecast,
    HeatConsumptionForecastResponse,
    HeatConsumptionResponse,
    HeatProductionCurrent,
    HeatProductionDataPoint,
    HeatProductionHistorical,
    HeatProductionPlanned,
    Site,
    SiteDetailResponse,
    SiteListResponse,
    StorageChargeDischarge,
    StorageChargeDischargeResponse,
    StorageState,
    StorageStateDataPoint,
    StorageStateHistorical,
} from './models'

import { DateTime } from 'luxon'

// ============================================================================
// Utility Functions
// ============================================================================

function parseISODate(dateString: string): DateTime {
    return DateTime.fromISO(dateString)
}

// ============================================================================
// Asset Mappers
// ============================================================================

export function mapAsset(dto: AssetDTO): Asset {
    return {
        id: dto.id,
        name: dto.name,
        type: dto.type,
        capacity: dto.capacity,
        efficiency: dto.efficiency,
        cost_per_mwh: dto.cost_per_mwh,
    }
}

export function mapAssetListResponse(dto: AssetListResponseDTO): AssetListResponse {
    return {
        assets: dto.assets.map(mapAsset),
    }
}

// ============================================================================
// Site Mappers
// ============================================================================

export function mapSite(dto: SiteDTO): Site {
    return {
        id: dto.id,
        name: dto.name,
        asset_ids: dto.asset_ids,
    }
}

export function mapSiteListResponse(dto: SiteListResponseDTO): SiteListResponse {
    return {
        sites: dto.sites.map(mapSite),
    }
}

export function mapSiteDetailResponse(dto: SiteDetailResponseDTO): SiteDetailResponse {
    return {
        site: mapSite(dto.site),
        assets: dto.assets.map(mapAsset),
    }
}

// ============================================================================
// Heat Production Mappers
// ============================================================================

export function mapHeatProductionCurrent(dto: HeatProductionCurrentDTO): HeatProductionCurrent {
    return {
        asset_id: dto.asset_id,
        value: dto.value,
        unit: dto.unit,
        timestamp: parseISODate(dto.timestamp),
    }
}

export function mapHeatProductionDataPoint(dto: HeatProductionDataPointDTO): HeatProductionDataPoint {
    return {
        timestamp: parseISODate(dto.timestamp),
        value: dto.value,
    }
}

export function mapHeatProductionHistorical(dto: HeatProductionHistoricalDTO): HeatProductionHistorical {
    return {
        asset_id: dto.asset_id,
        data_points: dto.data_points.map(mapHeatProductionDataPoint),
        start_time: parseISODate(dto.start_time),
        end_time: parseISODate(dto.end_time),
        resolution_minutes: dto.resolution_minutes,
    }
}

export function mapHeatProductionPlanned(dto: HeatProductionPlannedDTO): HeatProductionPlanned {
    return {
        asset_id: dto.asset_id,
        data_points: dto.data_points.map(mapHeatProductionDataPoint),
        start_time: parseISODate(dto.start_time),
        end_time: parseISODate(dto.end_time),
        resolution_minutes: dto.resolution_minutes,
    }
}

// ============================================================================
// Heat Consumption Mappers
// ============================================================================

export function mapHeatConsumption(dto: HeatConsumptionDTO): HeatConsumption {
    return {
        timestamp: parseISODate(dto.timestamp),
        value: dto.value,
    }
}

export function mapHeatConsumptionResponse(dto: HeatConsumptionResponseDTO): HeatConsumptionResponse {
    return {
        asset_id: dto.asset_id,
        consumption: dto.consumption.map(mapHeatConsumption),
        start_time: parseISODate(dto.start_time),
        end_time: parseISODate(dto.end_time),
        resolution_minutes: dto.resolution_minutes,
        unit: dto.unit,
    }
}

export function mapHeatConsumptionForecast(dto: HeatConsumptionForecastDTO): HeatConsumptionForecast {
    return {
        timestamp: parseISODate(dto.timestamp),
        value: dto.value,
    }
}

export function mapHeatConsumptionForecastResponse(dto: HeatConsumptionForecastResponseDTO): HeatConsumptionForecastResponse {
    return {
        asset_id: dto.asset_id,
        forecast: dto.forecast.map(mapHeatConsumptionForecast),
        forecast_start: parseISODate(dto.forecast_start),
        forecast_end: parseISODate(dto.forecast_end),
        resolution_minutes: dto.resolution_minutes,
        unit: dto.unit,
    }
}

// ============================================================================
// Storage Mappers
// ============================================================================

export function mapStorageChargeDischarge(dto: StorageChargeDischargeDTO): StorageChargeDischarge {
    return {
        timestamp: parseISODate(dto.timestamp),
        charge: dto.charge,
        discharge: dto.discharge,
        net_flow: dto.net_flow,
    }
}

export function mapStorageChargeDischargeResponse(dto: StorageChargeDischargeResponseDTO): StorageChargeDischargeResponse {
    return {
        asset_id: dto.asset_id,
        data_points: dto.data_points.map(mapStorageChargeDischarge),
        start_time: parseISODate(dto.start_time),
        end_time: parseISODate(dto.end_time),
        resolution_minutes: dto.resolution_minutes,
    }
}

export function mapStorageState(dto: StorageStateDTO): StorageState {
    return {
        asset_id: dto.asset_id,
        stored_energy_mwh: dto.stored_energy_mwh,
        capacity_mwh: dto.capacity_mwh,
        state_of_charge_percent: dto.state_of_charge_percent,
        timestamp: parseISODate(dto.timestamp),
    }
}

export function mapStorageStateDataPoint(dto: StorageStateDataPointDTO): StorageStateDataPoint {
    return {
        timestamp: parseISODate(dto.timestamp),
        stored_energy_mwh: dto.stored_energy_mwh,
        state_of_charge_percent: dto.state_of_charge_percent,
    }
}

export function mapStorageStateHistorical(dto: StorageStateHistoricalDTO): StorageStateHistorical {
    return {
        asset_id: dto.asset_id,
        capacity_mwh: dto.capacity_mwh,
        data_points: dto.data_points.map(mapStorageStateDataPoint),
        start_time: parseISODate(dto.start_time),
        end_time: parseISODate(dto.end_time),
        resolution_minutes: dto.resolution_minutes,
    }
}

// ============================================================================
// Electricity Price Mappers
// ============================================================================

export function mapElectricityPrice(dto: ElectricityPriceDTO): ElectricityPrice {
    return {
        timestamp: parseISODate(dto.timestamp),
        price: dto.price,
    }
}

export function mapElectricityPriceResponse(dto: ElectricityPriceResponseDTO): ElectricityPriceResponse {
    return {
        prices: dto.prices.map(mapElectricityPrice),
        start_time: parseISODate(dto.start_time),
        end_time: parseISODate(dto.end_time),
        resolution_minutes: dto.resolution_minutes,
        currency: dto.currency,
        unit: dto.unit,
    }
}
