import type { FetchOptions } from 'ofetch'
import type { ApiError } from './errors'
import { ResultAsync } from 'neverthrow'
import { ofetch } from 'ofetch'
import { useAuthStore } from '@/stores/auth.ts'
import { parseApiError } from './errors'

export const api = ofetch.create({
    onRequest: (context) => {
        const authStore = useAuthStore()
        if (authStore.token) {
            context.options.headers.append('Authorization', authStore.token)
        }
    },
    headers: {
    // place for default headers
    },
    baseURL: import.meta.env.VITE_APP_BASE_URL,
})

export function apiRequest<T>(
    url: string,
    options?: FetchOptions<'json'>,
): ResultAsync<T, ApiError> {
    return ResultAsync.fromPromise(
        api<T>(url, options),
        error => parseApiError(error),
    )
}
