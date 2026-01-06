<template>
  <TimeSeriesChart
    :series="chartSeries"
    :y-axis-label="'State of Charge (%)'"
    :height="height"
    :show-legend="false"
  />
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import TimeSeriesChart from '../base/TimeSeriesChart.vue';
import type { ChartSeries } from '@/composables/useChartOptions';
import type { StorageStateHistorical } from '@/models/models';
import { CHART_COLORS } from '@/utils/chart-colors';

const props = withDefaults(
  defineProps<{
    siteId: string;
    storageAssetId?: string;
    height?: string;
  }>(),
  {
    height: '400px',
  }
);

const storageHistory = ref<StorageStateHistorical | null>(null);
const loading = ref(true);

const chartSeries = computed<ChartSeries[]>(() => {
  if (!storageHistory.value) return [];

  return [
    {
      name: 'Storage Level',
      data: storageHistory.value.data_points.map((point) => ({
        timestamp: point.timestamp,
        value: point.state_of_charge_percent,
      })),
      type: 'area',
      lineStyle: 'solid',
      color: CHART_COLORS.teal, // Teal
    },
  ];
});

// Fetch data on mount
onMounted(async () => {
  try {
    loading.value = true;
    // In a real app, this would be an API call
    const data = getMockSiteData(props.siteId);
    if (data && data.storageHistory.length > 0) {
      // If storageAssetId is provided, find that specific storage
      // Otherwise, use the first storage asset
      if (props.storageAssetId) {
        storageHistory.value = data.storageHistory.find(
          h => h.asset_id === props.storageAssetId
        ) || data.storageHistory[0];
      } else {
        storageHistory.value = data.storageHistory[0];
      }
    }
  } finally {
    loading.value = false;
  }
});
</script>
