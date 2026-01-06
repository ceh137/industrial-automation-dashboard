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
import type { HeatProductionHistorical } from '@/models/models';
import { getChartColors } from '@/utils/chart-colors';
import { getMockSiteData } from '@/data/mock';

const props = withDefaults(
  defineProps<{
    siteId: string;
    height?: string;
  }>(),
  {
    height: '420px',
  }
);

const productionData = ref<HeatProductionHistorical[]>([]);
const assetNames = ref<Record<string, string>>({});
const loading = ref(true);

const colors = getChartColors();

const chartSeries = computed<ChartSeries[]>(() => {
  return productionData.value.map((data, index) => {
    const assetName = assetNames.value[data.asset_id] || `Asset ${index + 1}`;
    return {
      name: assetName,
      data: data.data_points,
      type: 'line',
      lineStyle: 'solid',
      color: colors[index % colors.length],
    };
  });
});

// Fetch data on mount
onMounted(async () => {
  try {
    loading.value = true;
    // In a real app, this would be an API call
    const data = getMockSiteData(props.siteId);
    if (data) {
      productionData.value = data.historicalProduction;
      // Build asset names map
      const map: Record<string, string> = {};
      data.assets.forEach((asset) => {
        map[asset.id] = asset.name;
      });
      assetNames.value = map;
    }
  } finally {
    loading.value = false;
  }
});
</script>
