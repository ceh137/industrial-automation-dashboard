import type { DateTime } from 'luxon'
import type { Ref } from 'vue'
import type { ApiError } from '@/api'
import type { Asset, HeatProductionCurrent, HeatProductionHistorical, HeatProductionPlanned } from '@/models'
import { ref, toRef, watch } from 'vue'
import { getCurrentHeatProduction, getHistoricalHeatProduction, getPlannedHeatProduction } from '@/api'

export function useAssetsHeatProductionHistoricalData(assets: Ref<Asset[]> | Asset[], startDate: Ref<DateTime>, endDate: Ref<DateTime>, options: { enabled: Ref<boolean> }) {
    const assetsRef = toRef(assets)
    const data = ref<Record<string, HeatProductionHistorical>>({})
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
            const result = await getHistoricalHeatProduction(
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

    // fetch when dependencies change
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

export function useAssetsHeatProductionPlannedData(assets: Ref<Asset[]> | Asset[], startDate: Ref<DateTime>, endDate: Ref<DateTime>, options: { enabled: Ref<boolean> }) {
    const assetsRef = toRef(assets)
    const data = ref<Record<string, HeatProductionPlanned>>({})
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
            const result = await getPlannedHeatProduction(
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

    // fetch when dependencies change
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

export function useAssetsHeatProductionRealtimeData(assets: Ref<Asset[]> | Asset[]) {
    const assetsRef = toRef(assets)
    const data = ref<Record<string, HeatProductionCurrent>>({})
    const isLoading = ref(false)
    const isError = ref(false)
    const errors = ref<Record<string, ApiError>>({})

    const fetchData = async () => {
        isLoading.value = true
        isError.value = false
        errors.value = {}
        data.value = {}

        await new Promise(resolve => setTimeout(resolve, 500))

        const promises = assetsRef.value.map(async (asset) => {
            const result = await getCurrentHeatProduction(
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

    // fetch when dependencies change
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
