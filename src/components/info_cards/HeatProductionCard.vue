<script setup lang="ts">
import type { ChartSeries } from '@/composables/useChartOptions.ts'
import type { Asset } from '@/models'
import { DateTime, Duration } from 'luxon'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import TimeSeriesChart from '@/components/charts/TimeSeriesChart.vue'
import ApiErrorAlert from '@/components/errors/ApiErrorAlert.vue'
import AssetFilter from '@/components/filters/AssetFilter.vue'
import CardFilters from '@/components/filters/CardFilters.vue'
import CardTimeRangeSelect from '@/components/filters/CardTimeRangeSelect.vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
    useAssetsHeatProductionHistoricalData,
    useAssetsHeatProductionPlannedData,
    useAssetsHeatProductionRealtimeData,
} from '@/composables/useAssetsHeatProduction.ts'
import { getChartColors } from '@/utils/chart-colors.ts'
import Skeleton from '../ui/skeleton/Skeleton.vue'

const props = defineProps<{
    assets: Asset[]
}>()

const startDate = ref(DateTime.now().minus(Duration.fromObject({ days: 7 })))
// so that we show forecast from the start
const endDate = ref(DateTime.now().plus(Duration.fromObject({ days: 2 })))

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

const startDatePlanned = computed(() => {
    if (startDate.value < now.value) {
        return now.value
    }
    return startDate.value
})

const endDatePlanned = computed(() => {
    return endDate.value
})

const shouldFetchHistorical = computed(() => {
    return startDate.value <= now.value && endDate.value >= startDate.value
})

const shouldFetchPlanned = computed(() => {
    return endDate.value >= now.value && startDate.value <= endDate.value
})

const {
    data: heatProdHistorical,
    isLoading: isLoadingHistorical,
    isError: isErrorHistorical,
    errors: errorsHistorical,
} = useAssetsHeatProductionHistoricalData(
    props.assets,
    startDateHistorical,
    endDateHistorical,
    { enabled: shouldFetchHistorical },
)

const {
    data: heatProdPlanned,
    isLoading: isLoadingPlanned,
    isError: isErrorPlanned,
    errors: errorsPlanned,
} = useAssetsHeatProductionPlannedData(
    props.assets,
    startDatePlanned,
    endDatePlanned,
    { enabled: shouldFetchPlanned },
)

const {
    data: heatProdRealtime,
    refetch: refreshRealtimeHeatProduction,
    isError: isErrorRealtime,
    errors: errorsRealtime,
} = useAssetsHeatProductionRealtimeData(
    props.assets,
)

const isLoading = computed(() => isLoadingHistorical.value || isLoadingPlanned.value)
const hasError = computed(() => isErrorHistorical.value || isErrorPlanned.value || isErrorRealtime.value)

const errors = computed(() => {
    const errorList = []

    const historicalErrors = Object.values(errorsHistorical.value || {})
    if (historicalErrors.length > 0) {
        errorList.push(historicalErrors[0])
    }

    const plannedErrors = Object.values(errorsPlanned.value || {})
    if (plannedErrors.length > 0) {
        errorList.push(plannedErrors[0])
    }

    const realtimeErrors = Object.values(errorsRealtime.value || {})
    if (realtimeErrors.length > 0) {
        errorList.push(realtimeErrors[0])
    }

    return errorList
})

const colors = getChartColors()

const heatProductionSeries = computed<ChartSeries[]>(() => {
    const historicalSeries = filteredAssets.value
        .map((asset) => {
            const assetData = heatProdHistorical.value[asset.id]

            if (!assetData || assetData.data_points.length === 0) {
                return null
            }

            const originalIndex = props.assets.findIndex(a => a.id === asset.id)

            return {
                name: asset.name,
                data: assetData.data_points,
                type: 'line' as const,
                lineStyle: 'solid' as const,
                color: colors[originalIndex % colors.length],
            }
        })
        .filter((series): series is NonNullable<typeof series> => series !== null)

    const plannedSeries = filteredAssets.value
        .map((asset) => {
            const assetData = heatProdPlanned.value[asset.id]

            if (!assetData || assetData.data_points.length === 0) {
                return null
            }

            const originalIndex = props.assets.findIndex(a => a.id === asset.id)

            return {
                name: `${asset.name} (Planned)`,
                data: assetData.data_points,
                type: 'line' as const,
                lineStyle: 'dashed' as const,
                color: colors[originalIndex % colors.length],
            }
        })
        .filter((series): series is NonNullable<typeof series> => series !== null)

    return [...historicalSeries, ...plannedSeries]
})
const interval = ref()
onMounted(() => {
    interval.value = setInterval(() => {
        refreshRealtimeHeatProduction()
    }, 5 * 1000)
})

onUnmounted(() => {
    clearInterval(interval.value)
})
</script>

<template>
    <Card>
        <CardHeader>
            <div class="flex items-start justify-between gap-2 sm:gap-4">
                <div class="flex-1 min-w-0">
                    <CardTitle>Heat Production</CardTitle>
                    <CardDescription>Production across all assets</CardDescription>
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

            <div v-if="!isErrorRealtime" class="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 mb-4 sm:mb-6">
                <div v-for="asset in filteredAssets" :key="asset.id" class="p-2 sm:p-4 rounded-lg border bg-card">
                    <div class="text-xs text-muted-foreground mb-1">
                        {{ asset.name }}
                    </div>
                    <div class="text-xl sm:text-2xl font-bold">
                        {{ heatProdRealtime[asset.id]?.value ?? "--" }}
                    </div>
                    <div class="text-xs text-muted-foreground">
                        {{ heatProdRealtime[asset.id]?.unit ?? "--" }}
                    </div>
                </div>
            </div>

            <Skeleton v-if="isLoading" class="w-full h-[420px]" />

            <div v-else-if="assets.length === 0" class="flex items-center justify-center h-[420px] text-muted-foreground">
                <div class="text-center">
                    <p class="text-sm">
                        No heat production assets available
                    </p>
                </div>
            </div>

            <TimeSeriesChart
                v-else-if="!isErrorHistorical && !isErrorPlanned"
                :series="heatProductionSeries"
                y-axis-label="MW"
                height="420px"
                :show-legend="true"
            />
        </CardContent>
    </Card>
</template>

<style scoped>

</style>
