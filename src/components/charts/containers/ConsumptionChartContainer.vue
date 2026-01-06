<template>
  <TimeSeriesChart
    :series="chartSeries"
    :y-axis-label="'MW'"
    :height="height"
    :show-legend="true"
  />
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import TimeSeriesChart from '../base/TimeSeriesChart.vue';
import type { ChartSeries } from '@/composables/useChartOptions';
import type { HeatConsumptionResponse, HeatConsumptionForecastResponse } from '@/models/models';
import { CHART_COLORS } from '@/utils/chart-colors';
import { getMockSiteData } from '@/data/mock';

const props = withDefaults(
  defineProps<{
    siteId: string;
    height?: string;
  }>(),
  {
    height: '400px',
  }
);

const consumption = ref<HeatConsumptionResponse | null>(null);
const forecast = ref<HeatConsumptionForecastResponse | null>(null);
const loading = ref(true);

const chartSeries = computed<ChartSeries[]>(() => {
  if (!consumption.value || !forecast.value) return [];

  return [
    {
      name: 'Actual Consumption',
      data: consumption.value.consumption,
      type: 'line',
      lineStyle: 'solid',
      color: CHART_COLORS.primary, // Blue
    },
    {
      name: 'Forecast',
      data: forecast.value.forecast.slice(0, 48), // Show next 48 hours
      type: 'line',
      lineStyle: 'dashed',
      color: CHART_COLORS.orange, // Orange
    },
  ];
});

// Fetch data on mount
onMounted(async () => {
  try {
    loading.value = true;
    // In a real app, this would be an API call
    const data = getMockSiteData(props.siteId);
    if (data) {
      consumption.value = data.consumption;
      forecast.value = data.consumptionForecast;
    }
  } finally {
    loading.value = false;
  }
});
</script>
