<template>
  <div :style="{ height: height }" class="w-full">
    <VChart :option="options" autoresize :theme="chartTheme" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import VChart from 'vue-echarts';
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { LineChart, BarChart } from 'echarts/charts';
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  DataZoomComponent,
} from 'echarts/components';
import { useChartOptions, type ChartSeries } from '@/composables/useChartOptions';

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
]);

const props = withDefaults(
  defineProps<{
    series: ChartSeries[];
    title?: string;
    yAxisLabel?: string;
    height?: string;
    showLegend?: boolean;
    enableZoom?: boolean;
  }>(),
  {
    height: '450px',
    showLegend: true,
    enableZoom: true,
  }
);

const seriesRef = computed(() => props.series);
const titleRef = computed(() => props.title);
const yAxisLabelRef = computed(() => props.yAxisLabel);
const showLegendRef = computed(() => props.showLegend);
const enableZoomRef = computed(() => props.enableZoom);

const { options } = useChartOptions({
  series: seriesRef,
  title: titleRef,
  yAxisLabel: yAxisLabelRef,
  showLegend: showLegendRef,
  enableZoom: enableZoomRef,
});

const chartTheme = ref('dark');
</script>
