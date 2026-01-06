/**
 * API Error types for neverthrow integration
 */

import type { HTTPValidationError } from '@/models'

export enum ApiErrorType {
    NETWORK_ERROR = 'NETWORK_ERROR',
    VALIDATION_ERROR = 'VALIDATION_ERROR',
    NOT_FOUND = 'NOT_FOUND',
    UNAUTHORIZED = 'UNAUTHORIZED',
    FORBIDDEN = 'FORBIDDEN',
    SERVER_ERROR = 'SERVER_ERROR',
    UNKNOWN_ERROR = 'UNKNOWN_ERROR',
}

export interface ApiError {
    type: ApiErrorType
    message: string
    statusCode?: number
    validationErrors?: HTTPValidationError
    originalError?: unknown
}

export function createApiError(
    type: ApiErrorType,
    message: string,
    statusCode?: number,
    validationErrors?: HTTPValidationError,
    originalError?: unknown,
): ApiError {
    return {
        type,
        message,
        statusCode,
        validationErrors,
        originalError,
    }
}

export function parseApiError(error: unknown): ApiError {
    // Handle FetchError from ofetch
    if (error && typeof error === 'object' && 'statusCode' in error) {
        const statusCode = (error as any).statusCode as number
        const data = (error as any).data

        switch (statusCode) {
            case 401:
                return createApiError(
                    ApiErrorType.UNAUTHORIZED,
                    'Unauthorized. Please log in.',
                    statusCode,
                    undefined,
                    error,
                )
            case 403:
                return createApiError(
                    ApiErrorType.FORBIDDEN,
                    'Access forbidden.',
                    statusCode,
                    undefined,
                    error,
                )
            case 404:
                return createApiError(
                    ApiErrorType.NOT_FOUND,
                    'Resource not found.',
                    statusCode,
                    undefined,
                    error,
                )
            case 422:
                return createApiError(
                    ApiErrorType.VALIDATION_ERROR,
                    'Validation error.',
                    statusCode,
                    data as HTTPValidationError,
                    error,
                )
            case 500:
            case 502:
            case 503:
            case 504:
                return createApiError(
                    ApiErrorType.SERVER_ERROR,
                    'Server error. Please try again later.',
                    statusCode,
                    undefined,
                    error,
                )
            default:
                return createApiError(
                    ApiErrorType.UNKNOWN_ERROR,
                    `Request failed with status ${statusCode}`,
                    statusCode,
                    undefined,
                    error,
                )
        }
    }

    // Handle network errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
        return createApiError(
            ApiErrorType.NETWORK_ERROR,
            'Network error. Please check your connection.',
            undefined,
            undefined,
            error,
        )
    }

    // Handle unknown errors
    const message = error instanceof Error ? error.message : 'An unknown error occurred'
    return createApiError(ApiErrorType.UNKNOWN_ERROR, message, undefined, undefined, error)
}
