import type { DateTime } from 'luxon'
import type { Ref } from 'vue'
import type { ApiError } from '@/api'
import type {
    Asset,
    HeatConsumptionForecastResponse,
    HeatConsumptionResponse,
} from '@/models'
import { ref, toRef, watch } from 'vue'
import {
    getHeatConsumption,
    getHeatConsumptionForecast,
} from '@/api'

export function useAssetsHeatConsumptionHistoricalData(assets: Ref<Asset[]> | Asset[], startDate: Ref<DateTime>, endDate: Ref<DateTime>, options: { enabled: Ref<boolean> }) {
    const assetsRef = toRef(assets)
    const data = ref<Record<string, HeatConsumptionResponse>>({})
    const isLoading = ref(false)
    const isError = ref(false)
    const errors = ref<Record<string, ApiError>>({})

    const fetchData = async () => {
        if (!options.enabled.value) {
            return
        }
        isLoading.value = true
        isError.value = false
        errors.value = {}
        data.value = {}

        // todo: remove in prod
        await new Promise(resolve => setTimeout(resolve, 500))

        const promises = assetsRef.value.map(async (asset) => {
            const result = await getHeatConsumption(
                asset.id,
                startDate.value,
                endDate.value,
            )

            result.match(
                (successData) => {
                    data.value[asset.id] = successData
                },
                (error) => {
                    errors.value[asset.id] = error
                    isError.value = true
                },
            )
        })

        await Promise.all(promises)
        isLoading.value = false
    }

    watch(
        [assetsRef, startDate, endDate],
        () => {
            fetchData()
        },
        { immediate: true, deep: true },
    )

    return {
        data,
        isLoading,
        isError,
        errors,
        refetch: fetchData,
    }
}

export function useAssetsHeatConsumptionPlannedData(assets: Ref<Asset[]> | Asset[], options: { enabled: Ref<boolean> }) {
    const assetsRef = toRef(assets)
    const data = ref<Record<string, HeatConsumptionForecastResponse>>({})
    const isLoading = ref(false)
    const isError = ref(false)
    const errors = ref<Record<string, ApiError>>({})

    const fetchData = async () => {
        if (!options.enabled.value) {
            return
        }
        isLoading.value = true
        isError.value = false
        errors.value = {}
        data.value = {}

        // todo: remove in prod
        await new Promise(resolve => setTimeout(resolve, 500))

        const promises = assetsRef.value.map(async (asset) => {
            const result = await getHeatConsumptionForecast(
                asset.id,
            )

            result.match(
                (successData) => {
                    data.value[asset.id] = successData
                },
                (error) => {
                    errors.value[asset.id] = error
                    isError.value = true
                },
            )
        })

        await Promise.all(promises)
        isLoading.value = false
    }

    watch(
        [assetsRef],
        () => {
            fetchData()
        },
        { immediate: true, deep: true },
    )

    return {
        data,
        isLoading,
        isError,
        errors,
        refetch: fetchData,
    }
}
