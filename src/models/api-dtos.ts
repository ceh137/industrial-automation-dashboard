/**
 * API Data Transfer Objects (DTOs)
 * These types match the exact structure from the API (wire format)
 * All timestamps are strings in ISO 8601 format
 */

// ============================================================================
// Enums
// ============================================================================

export enum AssetType {
    ELECTRIC_BOILER = 'electric_boiler',
    GAS_BOILER = 'gas_boiler',
    OIL_BOILER = 'oil_boiler',
    HEAT_STORAGE = 'heat_storage',
    DISTRICT_HEATING_NETWORK = 'district_heating_network',
}

// ============================================================================
// Asset DTOs
// ============================================================================

export interface AssetDTO {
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

export interface AssetUpdateDTO {
    /** Human-readable asset name */
    name?: string | null
    /** Production capacity in MW (for production assets) or storage capacity in MWh (for storage assets) */
    capacity?: number | null
    /** Efficiency as a decimal (0.0-1.0) for production assets */
    efficiency?: number | null
    /** Cost of heat production per MWh in EUR (for gas and oil boilers) */
    cost_per_mwh?: number | null
}

export interface AssetListResponseDTO {
    /** List of all assets */
    assets: AssetDTO[]
}

// ============================================================================
// Site DTOs
// ============================================================================

export interface SiteDTO {
    /** Unique site identifier */
    id: string
    /** Human-readable site name */
    name: string
    /** List of asset IDs belonging to this site */
    asset_ids: string[]
}

export interface SiteListResponseDTO {
    /** List of all sites */
    sites: SiteDTO[]
}

export interface SiteDetailResponseDTO {
    /** Site information */
    site: SiteDTO
    /** List of assets belonging to this site */
    assets: AssetDTO[]
}

// ============================================================================
// Heat Production DTOs
// ============================================================================

export interface HeatProductionCurrentDTO {
    /** Asset identifier */
    asset_id: string
    /** Current heat production value */
    value: number
    /** Unit of measurement */
    unit: string
    /** Timestamp of the measurement (ISO 8601 string) */
    timestamp: string
}

export interface HeatProductionDataPointDTO {
    /** Timestamp of the measurement (ISO 8601 string) */
    timestamp: string
    /** Heat production value */
    value: number
}

export interface HeatProductionHistoricalDTO {
    /** Asset identifier */
    asset_id: string
    /** Historical data points */
    data_points: HeatProductionDataPointDTO[]
    /** Start of the time range (ISO 8601 string) */
    start_time: string
    /** End of the time range (ISO 8601 string) */
    end_time: string
    /** Time resolution in minutes */
    resolution_minutes: number
}

export interface HeatProductionPlannedDTO {
    /** Asset identifier */
    asset_id: string
    /** Planned production data points */
    data_points: HeatProductionDataPointDTO[]
    /** Start of the planned period (ISO 8601 string) */
    start_time: string
    /** End of the planned period (ISO 8601 string) */
    end_time: string
    /** Time resolution in minutes */
    resolution_minutes: number
}

// ============================================================================
// Heat Consumption DTOs
// ============================================================================

export interface HeatConsumptionDTO {
    /** Timestamp of the measurement (ISO 8601 string) */
    timestamp: string
    /** Heat consumption value */
    value: number
}

export interface HeatConsumptionResponseDTO {
    /** Asset identifier */
    asset_id: string
    /** List of consumption data points */
    consumption: HeatConsumptionDTO[]
    /** Start of the time range (ISO 8601 string) */
    start_time: string
    /** End of the time range (ISO 8601 string) */
    end_time: string
    /** Time resolution in minutes */
    resolution_minutes: number
    /** Unit of measurement */
    unit: string
}

export interface HeatConsumptionForecastDTO {
    /** Timestamp of the forecast (ISO 8601 string) */
    timestamp: string
    /** Forecasted heat consumption value */
    value: number
}

export interface HeatConsumptionForecastResponseDTO {
    /** Asset identifier */
    asset_id: string
    /** List of forecasted consumption data points */
    forecast: HeatConsumptionForecastDTO[]
    /** Start of the forecast period (ISO 8601 string) */
    forecast_start: string
    /** End of the forecast period (ISO 8601 string) */
    forecast_end: string
    /** Time resolution in minutes */
    resolution_minutes: number
    /** Unit of measurement */
    unit: string
}

// ============================================================================
// Storage DTOs
// ============================================================================

export interface StorageChargeDischargeDTO {
    /** Timestamp of the measurement (ISO 8601 string) */
    timestamp: string
    /** Charge rate in MW (heat being stored, positive value) */
    charge: number
    /** Discharge rate in MW (heat being released, positive value) */
    discharge: number
    /** Net flow: discharge - charge (positive = discharging, negative = charging) */
    net_flow: number
}

export interface StorageChargeDischargeResponseDTO {
    /** Asset identifier */
    asset_id: string
    /** List of charge/discharge data points */
    data_points: StorageChargeDischargeDTO[]
    /** Start of the time range (ISO 8601 string) */
    start_time: string
    /** End of the time range (ISO 8601 string) */
    end_time: string
    /** Time resolution in minutes */
    resolution_minutes: number
}

export interface StorageStateDTO {
    /** Asset identifier */
    asset_id: string
    /** Current stored energy in MWh */
    stored_energy_mwh: number
    /** Storage capacity in MWh */
    capacity_mwh: number
    /** State of charge as percentage (0-100) */
    state_of_charge_percent: number
    /** Timestamp of the measurement (ISO 8601 string) */
    timestamp: string
}

export interface StorageStateDataPointDTO {
    /** Timestamp of the measurement (ISO 8601 string) */
    timestamp: string
    /** Stored energy in MWh */
    stored_energy_mwh: number
    /** State of charge as percentage (0-100) */
    state_of_charge_percent: number
}

export interface StorageStateHistoricalDTO {
    /** Asset identifier */
    asset_id: string
    /** Storage capacity in MWh */
    capacity_mwh: number
    /** Historical state data points */
    data_points: StorageStateDataPointDTO[]
    /** Start of the time range (ISO 8601 string) */
    start_time: string
    /** End of the time range (ISO 8601 string) */
    end_time: string
    /** Time resolution in minutes */
    resolution_minutes: number
}

// ============================================================================
// Electricity Price DTOs
// ============================================================================

export interface ElectricityPriceDTO {
    /** Timestamp of the price (ISO 8601 string) */
    timestamp: string
    /** Electricity price */
    price: number
}

export interface ElectricityPriceResponseDTO {
    /** List of price data points */
    prices: ElectricityPriceDTO[]
    /** Start of the time range (ISO 8601 string) */
    start_time: string
    /** End of the time range (ISO 8601 string) */
    end_time: string
    /** Time resolution in minutes */
    resolution_minutes: number
    /** Currency of the prices */
    currency: string
    /** Unit for the price */
    unit: string
}

// ============================================================================
// Error DTOs
// ============================================================================

export interface ValidationError {
    loc: (string | number)[]
    msg: string
    type: string
}

export interface HTTPValidationError {
    detail?: ValidationError[]
}
