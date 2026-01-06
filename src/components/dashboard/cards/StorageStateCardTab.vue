<script setup lang="ts">
import type { ApiError } from '@/api'
import type { ChartSeries } from '@/composables/useChartOptions.ts'
import type { StorageState, StorageStateHistorical } from '@/models'
import { GaugeChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent } from 'echarts/components'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { computed, onMounted, ref } from 'vue'
import VChart from 'vue-echarts'
import TimeSeriesChart from '@/components/charts/base/TimeSeriesChart.vue'
import ApiErrorAlert from '@/components/errors/ApiErrorAlert.vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'
import { CHART_COLORS } from '@/utils/chart-colors.ts'

const props = defineProps<{
    storageState: StorageState
    historicalState?: StorageStateHistorical
    isHistoricalLoading?: boolean
    historicalError?: ApiError
}>()

// Register ECharts components
use([
    CanvasRenderer,
    GaugeChart,
    TitleComponent,
    TooltipComponent,
])

function getCssVarColor(varName: string): string {
    if (typeof window === 'undefined')
        return '#000'

    const tempEl = document.createElement('div')
    tempEl.style.color = `var(${varName})`
    document.body.appendChild(tempEl)

    const computedColor = getComputedStyle(tempEl).color
    document.body.removeChild(tempEl)

    return computedColor || '#000'
}

const foregroundColor = ref('#ffffff')
const borderColor = ref('#e5e7eb')

onMounted(() => {
    foregroundColor.value = getCssVarColor('--foreground')
    borderColor.value = getCssVarColor('--border')
})

const alertLevel = computed(() => {
    const soc = props.storageState.state_of_charge_percent
    if (soc < 20)
        return 'critical'
    if (soc > 90)
        return 'warning'
    return 'normal'
})

const gaugeColor = computed(() => {
    const soc = props.storageState.state_of_charge_percent
    if (soc < 20)
        return '#ef4444' // Red
    if (soc > 90)
        return '#eab308' // Yellow
    return '#22c55e' // Green
})

const gaugeOption = computed(() => ({
    series: [
        {
            type: 'gauge',
            startAngle: 90,
            endAngle: -270,
            radius: '100%',
            center: ['50%', '50%'],
            pointer: {
                show: false,
            },
            progress: {
                show: true,
                overlap: false,
                roundCap: true,
                clip: false,
                itemStyle: {
                    color: gaugeColor.value,
                },
                width: 30,
            },
            axisLine: {
                lineStyle: {
                    width: 30,
                    color: [[1, borderColor.value]],
                },
            },
            splitLine: {
                show: false,
            },
            axisTick: {
                show: false,
            },
            axisLabel: {
                show: false,
            },
            data: [
                {
                    value: props.storageState.state_of_charge_percent,
                },
            ],
            detail: {
                show: true,
                fontSize: 32,
                fontWeight: 'bold',
                formatter: '{value}%',
                color: foregroundColor.value,
                offsetCenter: [0, 0],
                valueAnimation: true,
            },
            title: {
                show: false,
            },
        },
    ],
}))

const alertVariant = computed(() => {
    if (alertLevel.value === 'critical')
        return 'destructive'
    return 'default'
})

const alertTitle = computed(() => {
    if (alertLevel.value === 'critical')
        return 'Low Storage Level'
    if (alertLevel.value === 'warning')
        return 'High Storage Level'
    return ''
})

const alertMessage = computed(() => {
    const soc = props.storageState.state_of_charge_percent
    if (alertLevel.value === 'critical') {
        return `Storage is at ${soc.toFixed(0)}%. Risk of insufficient capacity during peak demand. Consider increasing storage charge rate or reducing discharge.`
    }
    if (alertLevel.value === 'warning') {
        return `Storage is at ${soc.toFixed(0)}%. Approaching maximum capacity. Consider discharging to make room for future storage opportunities.`
    }
    return ''
})

const historicalSeries = computed<ChartSeries[]>(() => {
    if (!props.historicalState)
        return []

    return [
        {
            name: 'Historical Storage State',
            data: props.historicalState.data_points.map(point => ({
                timestamp: point.timestamp,
                value: point.state_of_charge_percent,
            })),
            type: 'area',
            lineStyle: 'solid',
            color: CHART_COLORS.teal, // Teal
        },
    ]
})
</script>

<template>
    <div class="space-y-4 mt-4">
        <Alert v-if="alertLevel !== 'normal'" :variant="alertVariant">
            <AlertTitle class="flex items-center gap-2">
                <span>{{ alertTitle }}</span>
            </AlertTitle>
            <AlertDescription class="text-xs mt-2">
                {{ alertMessage }}
            </AlertDescription>
        </Alert>

        <div class="flex justify-center">
            <VChart :option="gaugeOption" style="height: 250px; width: 250px" autoresize />
        </div>

        <div class="flex flex-col justify-center">
            <Skeleton v-if="isHistoricalLoading" class="w-full h-[400px]" />
            <ApiErrorAlert v-else-if="historicalError" :error="historicalError" class="w-full" />
            <TimeSeriesChart
                v-else
                :series="historicalSeries"
                y-axis-label="State of Charge (%)"
                height="400px"
                :show-legend="false"
            />
        </div>

        <div class="space-y-2 text-sm">
            <div class="flex justify-between">
                <span class="text-muted-foreground">Stored Energy</span>
                <span class="font-medium">{{ storageState.stored_energy_mwh.toFixed(1) }} MWh</span>
            </div>
            <div class="flex justify-between">
                <span class="text-muted-foreground">Capacity</span>
                <span class="font-medium">{{ storageState.capacity_mwh.toFixed(1) }} MWh</span>
            </div>
        </div>
    </div>
</template>

<style scoped>

</style>
