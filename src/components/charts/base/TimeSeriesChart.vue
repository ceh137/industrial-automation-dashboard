<script setup lang="ts">
import type { ChartSeries } from '@/composables/useChartOptions'
import { BarChart, LineChart } from 'echarts/charts'
import {
    DataZoomComponent,
    GridComponent,
    LegendComponent,
    TitleComponent,
    TooltipComponent,
} from 'echarts/components'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { computed, ref } from 'vue'
import VChart from 'vue-echarts'
import { useChartOptions } from '@/composables/useChartOptions'

const props = withDefaults(
    defineProps<{
        series: ChartSeries[]
        title?: string
        yAxisLabel?: string
        height?: string
        showLegend?: boolean
        enableZoom?: boolean
    }>(),
    {
        height: '450px',
        showLegend: true,
        enableZoom: true,
    },
)

// Register ECharts components
use([
    CanvasRenderer,
    LineChart,
    BarChart,
    TitleComponent,
    TooltipComponent,
    LegendComponent,
    GridComponent,
    DataZoomComponent,
])

const seriesRef = computed(() => props.series)
const titleRef = computed(() => props.title)
const yAxisLabelRef = computed(() => props.yAxisLabel)
const showLegendRef = computed(() => props.showLegend)
const enableZoomRef = computed(() => props.enableZoom)

const { options } = useChartOptions({
    series: seriesRef,
    title: titleRef,
    yAxisLabel: yAxisLabelRef,
    showLegend: showLegendRef,
    enableZoom: enableZoomRef,
})

const chartTheme = ref('dark')
</script>

<template>
    <div :style="{ height }" class="w-full">
        <VChart :option="options" autoresize :theme="chartTheme" />
    </div>
</template>
