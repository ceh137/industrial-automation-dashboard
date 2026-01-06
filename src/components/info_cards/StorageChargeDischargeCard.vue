<script setup lang="ts">
import type { ChartSeries } from '@/composables/useChartOptions.ts'
import type { Asset, StorageChargeDischarge } from '@/models'
import { DateTime, Duration } from 'luxon'
import { computed, onMounted, ref, watch } from 'vue'
import { getPlannedStorageChargeDischarge, getStorageChargeDischarge } from '@/api'
import TimeSeriesChart from '@/components/charts/TimeSeriesChart.vue'
import ApiErrorAlert from '@/components/errors/ApiErrorAlert.vue'
import CardFilters from '@/components/filters/CardFilters.vue'
import CardTimeRangeSelect from '@/components/filters/CardTimeRangeSelect.vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useApiRequest } from '@/composables/useApiRequest.ts'
import Skeleton from '../ui/skeleton/Skeleton.vue'

const props = defineProps<{
    assets: Asset[]
}>()

const startDate = ref(DateTime.now().minus(Duration.fromObject({ days: 7 })))
// so that we show forecast from the start
const endDate = ref(DateTime.now().plus(Duration.fromObject({ days: 2 })))

const selectedAssetName = ref<string | undefined>(props.assets[0]?.name)

const selectedAsset = computed(() =>
    // component won't run without assets (special state will be shown)
    props.assets.find(asset => asset.name === selectedAssetName.value) || props.assets[0],
)

const startDateHistorical = computed(() => {
    if (startDate.value > DateTime.now()) {
        return DateTime.now()
    }
    return startDate.value
})

const endDateHistorical = computed(() => {
    if (endDate.value > DateTime.now()) {
        return DateTime.now()
    }
    return endDate.value
})

const startDatePlanned = computed(() => {
    if (startDate.value < DateTime.now()) {
        return DateTime.now()
    }
    return startDate.value
})

const endDatePlanned = computed(() => {
    if (endDate.value < DateTime.now()) {
        return DateTime.now()
    }
    return endDate.value
})

const {
    data: chargeDischargeHistorical,
    isLoading: isLoadingHistorical,
    isError: isErrorHistorical,
    error: errorHistorical,
    refetch: refetchHistorical,
} = useApiRequest(
    () => getStorageChargeDischarge(
        selectedAsset.value?.id || '',
        startDateHistorical.value,
        endDateHistorical.value,
    ),
    { immediate: false },
)

const {
    data: chargeDischargePlanned,
    isLoading: isLoadingPlanned,
    isError: isErrorPlanned,
    error: errorPlanned,
    refetch: refetchPlanned,
} = useApiRequest(
    () => getPlannedStorageChargeDischarge(
        selectedAsset.value?.id || '',
        startDatePlanned.value,
        endDatePlanned.value,
    ),
    { immediate: false },
)

function fetchData() {
    if (selectedAsset.value?.id) {
        refetchHistorical()
        refetchPlanned()
    }
}

watch([selectedAsset, startDate, endDate], fetchData)

onMounted(fetchData)

const isLoading = computed(() => isLoadingHistorical.value || isLoadingPlanned.value)
const hasError = computed(() => isErrorHistorical.value || isErrorPlanned.value)

const errors = computed(() => {
    const errorList = []
    if (errorHistorical.value)
        errorList.push(errorHistorical.value)
    if (errorPlanned.value)
        errorList.push(errorPlanned.value)
    return errorList
})

const chargeDischargeChartSeries = computed<ChartSeries[]>(() => {
    const series: ChartSeries[] = []

    const dischargeColor = 'rgb(239, 68, 68)'
    const chargeColor = 'rgb(34, 197, 94)'

    // makes color lighter for planned part of series
    const adjustColorForPlanned = (color: string) => {
        const rgb = color.match(/\d+/g)?.map(Number)
        if (!rgb || rgb.length < 3)
            return color
        const [r, g, b] = rgb
        const lighten = (c: number) => Math.round(c + (255 - c) * 0.4)
        return `rgb(${lighten(r!)}, ${lighten(g!)}, ${lighten(b!)})`
    }

    const historicalData = chargeDischargeHistorical.value
    const plannedData = chargeDischargePlanned.value

    if (historicalData && historicalData.data_points.length > 0) {
        series.push({
            name: 'Discharge',
            data: historicalData.data_points.map((point: StorageChargeDischarge) => ({
                timestamp: point.timestamp,
                value: point.discharge,
            })),
            type: 'bar' as const,
            lineStyle: 'solid' as const,
            color: dischargeColor,
            barGap: '-100%',
        })

        series.push({
            name: 'Charge',
            data: historicalData.data_points.map((point: StorageChargeDischarge) => ({
                timestamp: point.timestamp,
                value: -point.charge,
            })),
            type: 'bar' as const,
            lineStyle: 'solid' as const,
            color: chargeColor,
            barGap: '-100%',
        })
    }

    if (plannedData && plannedData.data_points.length > 0) {
        series.push({
            name: 'Discharge Planned',
            data: plannedData.data_points.map((point: StorageChargeDischarge) => ({
                timestamp: point.timestamp,
                value: point.discharge,
            })),
            type: 'bar' as const,
            lineStyle: 'dashed' as const,
            color: adjustColorForPlanned(dischargeColor),
            barGap: '-100%',
        })

        series.push({
            name: 'Charge Planned',
            data: plannedData.data_points.map((point: StorageChargeDischarge) => ({
                timestamp: point.timestamp,
                value: -point.charge,
            })),
            type: 'bar' as const,
            lineStyle: 'dashed' as const,
            color: adjustColorForPlanned(chargeColor),
            barGap: '-100%',
        })
    }

    return series
})
</script>

<template>
    <Card>
        <CardHeader>
            <div class="flex items-start justify-between gap-2 sm:gap-4">
                <div class="flex-1 min-w-0">
                    <CardTitle>Storage Charge/Discharge</CardTitle>
                    <CardDescription>Charging and discharging activity</CardDescription>
                </div>

                <div class="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                    <CardTimeRangeSelect v-model:start-date="startDate" v-model:end-date="endDate" />
                    <CardFilters>
                        <div class="space-y-2">
                            <!-- eslint-disable-next-line vue-a11y/label-has-for -->
                            <Label class="text-sm font-medium" for="asset-selector">Asset</Label>
                            <Select id="asset-selector" v-model="selectedAssetName">
                                <SelectTrigger class="w-full">
                                    <SelectValue placeholder="Select asset" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem v-for="asset in assets" :key="asset.id" :value="asset.name">
                                        {{ asset.name }}
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardFilters>
                </div>
            </div>
        </CardHeader>
        <CardContent>
            <div v-if="assets.length === 0" class="flex items-center justify-center h-[420px] text-muted-foreground">
                <div class="text-center">
                    <p class="text-sm">
                        No storage assets available
                    </p>
                </div>
            </div>

            <template v-else>
                <div v-if="hasError" class="space-y-4 mb-6">
                    <ApiErrorAlert v-for="(error, index) in errors" :key="index" :error="error" />
                </div>

                <Skeleton v-if="isLoading" class="w-full h-[420px]" />
                <TimeSeriesChart
                    v-else-if="!isErrorHistorical && !isErrorPlanned"
                    :series="chargeDischargeChartSeries"
                    y-axis-label="MW"
                    height="420px"
                    :show-legend="true"
                />
            </template>
        </CardContent>
    </Card>
</template>

<style scoped>

</style>
