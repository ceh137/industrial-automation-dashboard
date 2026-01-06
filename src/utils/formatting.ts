import type { DateTime } from 'luxon'

/**
 * Format a number as currency
 */
export function formatCurrency(value: number, currency: string = 'EUR'): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    }).format(value)
}

/**
 * Format a number with units
 */
export function formatNumber(value: number, decimals: number = 1): string {
    return value.toFixed(decimals)
}

/**
 * Format a percentage
 */
export function formatPercentage(value: number, decimals: number = 1): string {
    return `${(value * 100).toFixed(decimals)}%`
}

/**
 * Format a DateTime object for display
 */
export function formatDateTime(dt: DateTime, format: string = 'yyyy-MM-dd HH:mm'): string {
    return dt.toFormat(format)
}

/**
 * Format a relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(dt: DateTime): string {
    return dt.toRelative() || ''
}

/**
 * Format capacity with appropriate unit
 */
export function formatCapacity(value: number, unit: 'MW' | 'MWh'): string {
    return `${formatNumber(value, 1)} ${unit}`
}
