/**
 * Domain Models
 * These types represent the data structures used within the application
 * All timestamps are properly typed as Luxon DateTime objects
 */

import type { DateTime } from 'luxon'
import { AssetType } from './api-dtos'

// Re-export AssetType enum for convenience
export { AssetType }

// ============================================================================
// Asset Models
// ============================================================================

export interface Asset {
    /** Unique asset identifier */
    id: string
    /** Human-readable asset name */
    name: string
    /** Type of the asset */
    type: AssetType
    /** Production capacity in MW (for production assets) or storage capacity in MWh (for storage assets) */
    capacity: number | null
    /** Efficiency as a decimal (0.0-1.0) for production assets */
    efficiency: number | null
    /** Cost of heat production per MWh in EUR (for gas and oil boilers) */
    cost_per_mwh: number | null
}

export interface AssetUpdate {
    /** Human-readable asset name */
    name: string | null
    /** Production capacity in MW (for production assets) or storage capacity in MWh (for storage assets) */
    capacity: number | null
    /** Efficiency as a decimal (0.0-1.0) for production assets */
    efficiency: number | null
    /** Cost of heat production per MWh in EUR (for gas and oil boilers) */
    cost_per_mwh: number | null
}

export interface AssetListResponse {
    /** List of all assets */
    assets: Asset[]
}

// ============================================================================
// Site Models
// ============================================================================

export interface Site {
    /** Unique site identifier */
    id: string
    /** Human-readable site name */
    name: string
    /** List of asset IDs belonging to this site */
    asset_ids: string[]
}

export interface SiteListResponse {
    /** List of all sites */
    sites: Site[]
}

export interface SiteDetailResponse {
    /** Site information */
    site: Site
    /** List of assets belonging to this site */
    assets: Asset[]
}

// ============================================================================
// Heat Production Models
// ============================================================================

export interface HeatProductionCurrent {
    /** Asset identifier */
    asset_id: string
    /** Current heat production value */
    value: number
    /** Unit of measurement */
    unit: string
    /** Timestamp of the measurement */
    timestamp: DateTime
}

export interface HeatProductionDataPoint {
    /** Timestamp of the measurement */
    timestamp: DateTime
    /** Heat production value */
    value: number
}

export interface HeatProductionHistorical {
    /** Asset identifier */
    asset_id: string
    /** Historical data points */
    data_points: HeatProductionDataPoint[]
    /** Start of the time range */
    start_time: DateTime
    /** End of the time range */
    end_time: DateTime
    /** Time resolution in minutes */
    resolution_minutes: number
}

export interface HeatProductionPlanned {
    /** Asset identifier */
    asset_id: string
    /** Planned production data points */
    data_points: HeatProductionDataPoint[]
    /** Start of the planned period */
    start_time: DateTime
    /** End of the planned period */
    end_time: DateTime
    /** Time resolution in minutes */
    resolution_minutes: number
}

// ============================================================================
// Heat Consumption Models
// ============================================================================

export interface HeatConsumption {
    /** Timestamp of the measurement */
    timestamp: DateTime
    /** Heat consumption value */
    value: number
}

export interface HeatConsumptionResponse {
    /** Asset identifier */
    asset_id: string
    /** List of consumption data points */
    consumption: HeatConsumption[]
    /** Start of the time range */
    start_time: DateTime
    /** End of the time range */
    end_time: DateTime
    /** Time resolution in minutes */
    resolution_minutes: number
    /** Unit of measurement */
    unit: string
}

export interface HeatConsumptionForecast {
    /** Timestamp of the forecast */
    timestamp: DateTime
    /** Forecasted heat consumption value */
    value: number
}

export interface HeatConsumptionForecastResponse {
    /** Asset identifier */
    asset_id: string
    /** List of forecasted consumption data points */
    forecast: HeatConsumptionForecast[]
    /** Start of the forecast period */
    forecast_start: DateTime
    /** End of the forecast period */
    forecast_end: DateTime
    /** Time resolution in minutes */
    resolution_minutes: number
    /** Unit of measurement */
    unit: string
}

// ============================================================================
// Storage Models
// ============================================================================

export interface StorageChargeDischarge {
    /** Timestamp of the measurement */
    timestamp: DateTime
    /** Charge rate in MW (heat being stored, positive value) */
    charge: number
    /** Discharge rate in MW (heat being released, positive value) */
    discharge: number
    /** Net flow: discharge - charge (positive = discharging, negative = charging) */
    net_flow: number
}

export interface StorageChargeDischargeResponse {
    /** Asset identifier */
    asset_id: string
    /** List of charge/discharge data points */
    data_points: StorageChargeDischarge[]
    /** Start of the time range */
    start_time: DateTime
    /** End of the time range */
    end_time: DateTime
    /** Time resolution in minutes */
    resolution_minutes: number
}

export interface StorageState {
    /** Asset identifier */
    asset_id: string
    /** Current stored energy in MWh */
    stored_energy_mwh: number
    /** Storage capacity in MWh */
    capacity_mwh: number
    /** State of charge as percentage (0-100) */
    state_of_charge_percent: number
    /** Timestamp of the measurement */
    timestamp: DateTime
}

export interface StorageStateDataPoint {
    /** Timestamp of the measurement */
    timestamp: DateTime
    /** Stored energy in MWh */
    stored_energy_mwh: number
    /** State of charge as percentage (0-100) */
    state_of_charge_percent: number
}

export interface StorageStateHistorical {
    /** Asset identifier */
    asset_id: string
    /** Storage capacity in MWh */
    capacity_mwh: number
    /** Historical state data points */
    data_points: StorageStateDataPoint[]
    /** Start of the time range */
    start_time: DateTime
    /** End of the time range */
    end_time: DateTime
    /** Time resolution in minutes */
    resolution_minutes: number
}

// ============================================================================
// Electricity Price Models
// ============================================================================

export interface ElectricityPrice {
    /** Timestamp of the price */
    timestamp: DateTime
    /** Electricity price */
    price: number
}

export interface ElectricityPriceResponse {
    /** List of price data points */
    prices: ElectricityPrice[]
    /** Start of the time range */
    start_time: DateTime
    /** End of the time range */
    end_time: DateTime
    /** Time resolution in minutes */
    resolution_minutes: number
    /** Currency of the prices */
    currency: string
    /** Unit for the price */
    unit: string
}
