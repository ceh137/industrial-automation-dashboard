<script setup lang="ts">
import type { ChartSeries } from '@/composables/useChartOptions.ts'
import type { Asset } from '@/models'
import { DateTime, Duration } from 'luxon'
import { computed, ref } from 'vue'
import TimeSeriesChart from '@/components/charts/TimeSeriesChart.vue'
import ApiErrorAlert from '@/components/errors/ApiErrorAlert.vue'
import AssetFilter from '@/components/filters/AssetFilter.vue'
import CardFilters from '@/components/filters/CardFilters.vue'
import CardTimeRangeSelect from '@/components/filters/CardTimeRangeSelect.vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
    useAssetsHeatConsumptionHistoricalData,
    useAssetsHeatConsumptionPlannedData,
} from '@/composables/useAssetsHeatConsumption.ts'
import { getChartColors } from '@/utils/chart-colors.ts'
import Skeleton from '../ui/skeleton/Skeleton.vue'

const props = defineProps<{
    assets: Asset[]
}>()

const startDate = ref(DateTime.now().minus(Duration.fromObject({ days: 7 })))
// to enable showing planned consumption
const endDate = ref(DateTime.now().plus(Duration.fromObject({ days: 5 })))

const selectedAssetNames = ref<string[]>(props.assets.map(a => a.name))

const filteredAssets = computed(() =>
    props.assets.filter(asset => selectedAssetNames.value.includes(asset.name)),
)

const now = computed(() => DateTime.now())

const startDateHistorical = computed(() => {
    return startDate.value
})

const endDateHistorical = computed(() => {
    if (endDate.value > now.value) {
        return now.value
    }
    return endDate.value
})

const shouldFetchHistorical = computed(() => {
    return startDate.value <= now.value && endDate.value >= startDate.value
})

const shouldFetchForecast = computed(() => {
    return endDate.value > now.value
})

const {
    data: heatConsHistorical,
    isLoading: isLoadingHistorical,
    isError: isErrorHistorical,
    errors: errorsHistorical,
} = useAssetsHeatConsumptionHistoricalData(
    props.assets,
    startDateHistorical,
    endDateHistorical,
    { enabled: shouldFetchHistorical },
)

const {
    data: heatConsForecast,
    isLoading: isLoadingForecast,
    isError: isErrorForecast,
    errors: errorsForecast,
} = useAssetsHeatConsumptionPlannedData(
    props.assets,
    { enabled: shouldFetchForecast },
)

const isLoading = computed(() => isLoadingHistorical.value || isLoadingForecast.value)
const hasError = computed(() => isErrorHistorical.value || isErrorForecast.value)

const errors = computed(() => {
    const errorList = []

    const historicalErrors = Object.values(errorsHistorical.value || {})
    if (historicalErrors.length > 0) {
        errorList.push(historicalErrors[0])
    }

    const forecastErrors = Object.values(errorsForecast.value || {})
    if (forecastErrors.length > 0) {
        errorList.push(forecastErrors[0])
    }

    return errorList
})

const colors = getChartColors()

const heatConsumptionSeries = computed<ChartSeries[]>(() => {
    const historicalSeries = filteredAssets.value
        .map((asset) => {
            const assetData = heatConsHistorical.value[asset.id]

            if (!assetData || assetData.consumption.length === 0) {
                return null
            }

            const originalIndex = props.assets.findIndex(a => a.id === asset.id)

            return {
                name: asset.name,
                data: assetData.consumption,
                type: 'line' as const,
                lineStyle: 'solid' as const,
                color: colors[originalIndex % colors.length],
            }
        })
        .filter((series): series is NonNullable<typeof series> => series !== null)

    const forecastSeries = filteredAssets.value
        .map((asset) => {
            const assetData = heatConsForecast.value[asset.id]

            if (!assetData || assetData.forecast.length === 0) {
                return null
            }

            const originalIndex = props.assets.findIndex(a => a.id === asset.id)

            return {
                name: `${asset.name} (Forecast)`,
                data: assetData.forecast,
                type: 'line' as const,
                lineStyle: 'dashed' as const,
                color: colors[originalIndex % colors.length],
            }
        })
        .filter((series): series is NonNullable<typeof series> => series !== null)

    return [...historicalSeries, ...forecastSeries]
})
</script>

<template>
    <Card>
        <CardHeader>
            <div class="flex items-start justify-between gap-2 sm:gap-4">
                <div class="flex-1 min-w-0">
                    <CardTitle>Heat Consumption</CardTitle>
                    <CardDescription>Consumption across all assets</CardDescription>
                </div>

                <div class="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                    <CardTimeRangeSelect v-model:start-date="startDate" v-model:end-date="endDate" />
                    <CardFilters>
                        <AssetFilter v-model="selectedAssetNames" :assets="assets" />
                    </CardFilters>
                </div>
            </div>
        </CardHeader>
        <CardContent>
            <div v-if="hasError" class="space-y-4 mb-6">
                <ApiErrorAlert v-for="(error, index) in errors" :key="index" :error="error" />
            </div>

            <Skeleton v-else-if="isLoading" class="w-full h-[420px]" />

            <div v-else-if="assets.length === 0" class="flex items-center justify-center h-[420px] text-muted-foreground">
                <div class="text-center">
                    <p class="text-sm">
                        No heat consumption assets available
                    </p>
                </div>
            </div>

            <TimeSeriesChart
                v-else-if="!isErrorHistorical"
                :series="heatConsumptionSeries"
                y-axis-label="MW"
                height="420px"
                :show-legend="true"
            />
        </CardContent>
    </Card>
</template>

<style scoped>

</style>
