<script setup lang="ts">
import type { ChartSeries } from '@/composables/useChartOptions.ts'
import { useBreakpoints } from '@vueuse/core'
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
import { useChartOptions } from '@/composables/useChartOptions.ts'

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

const breakpoints = useBreakpoints({
    sm: 640,
    md: 768,
    lg: 1024,
})

const isMobile = breakpoints.smaller('sm')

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
const showLegendRef = computed(() => props.showLegend && !isMobile.value)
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
