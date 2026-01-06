<script setup lang="ts">
import type { ChartSeries } from '@/composables/useChartOptions.ts'
import { DateTime, Duration } from 'luxon'
import { computed, ref, watch } from 'vue'
import { getElectricityPrices } from '@/api'
import TimeSeriesChart from '@/components/charts/base/TimeSeriesChart.vue'
import CardTimeRangeSelect from '@/components/dashboard/filters/CardTimeRangeSelect.vue'
import ApiErrorAlert from '@/components/errors/ApiErrorAlert.vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import { useApiRequest } from '@/composables/useApiRequest.ts'
import { CHART_COLORS } from '@/utils/chart-colors.ts'

const startDate = ref(DateTime.now().minus(Duration.fromObject({ days: 7 })))
const endDate = ref(DateTime.now())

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

const {
    isLoading,
    isError,
    error,
    data,
    refetch,
} = useApiRequest(() => getElectricityPrices(startDateHistorical.value, endDateHistorical.value))

const electricityPriceSeries = computed<ChartSeries[]>(() => {
    if (!data.value || data.value.prices.length === 0) {
        return []
    }

    return [
        {
            name: 'Electricity Price',
            data: data.value.prices.map((p) => {
                return {
                    timestamp: p.timestamp,
                    value: p.price,
                }
            }),
            type: 'line' as const,
            lineStyle: 'solid' as const,
            color: CHART_COLORS.success,
        },
    ]
})

watch([startDate, endDate], () => {
    refetch()
})
</script>

<template>
    <Card>
        <CardHeader>
            <div class="flex items-start justify-between gap-4">
                <div class="flex-1">
                    <CardTitle>Electricity Price</CardTitle>
                    <CardDescription>Market price over time</CardDescription>
                </div>

                <CardTimeRangeSelect v-model:start-date="startDate" v-model:end-date="endDate" />
            </div>
        </CardHeader>
        <CardContent>
            <div v-if="isError" class="space-y-4 mb-6">
                <ApiErrorAlert :error="error" />
            </div>

            <Skeleton v-if="isLoading" class="w-full h-[420px]" />
            <TimeSeriesChart
                v-else-if="!isError"
                :series="electricityPriceSeries"
                y-axis-label="EUR/MWh"
                height="420px"
                :show-legend="true"
            />
        </CardContent>
    </Card>
</template>

<style scoped>

</style>
