<template>
  <CandlestickChart
    :data="ohlcData"
    :y-axis-label="yAxisLabel"
    :height="height"
  />
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import CandlestickChart from '../base/CandlestickChart.vue';
import type { OHLCDataPoint } from '../base/CandlestickChart.vue';
import type { ElectricityPriceResponse, ElectricityPrice } from '@/models/models';
import { getMockSiteData } from '@/data/mock';
import { DateTime } from 'luxon';

const props = withDefaults(
  defineProps<{
    siteId: string;
    height?: string;
  }>(),
  {
    height: '400px',
  }
);

const priceData = ref<ElectricityPriceResponse | null>(null);
const loading = ref(true);

const yAxisLabel = computed(() => {
  if (!priceData.value) return 'EUR/MWh';
  return `${priceData.value.currency}/${priceData.value.unit.split('/')[1] || 'MWh'}`;
});

// Aggregate 15-minute data into hourly OHLC candles
function aggregateToHourlyOHLC(prices: ElectricityPrice[]): OHLCDataPoint[] {
  const hourlyData: { [key: string]: ElectricityPrice[] } = {};

  // Group by hour
  prices.forEach(price => {
    const hourKey = price.timestamp.startOf('hour').toISO();
    if (!hourlyData[hourKey]) {
      hourlyData[hourKey] = [];
    }
    hourlyData[hourKey].push(price);
  });

  // Convert to OHLC format
  return Object.entries(hourlyData)
    .map(([hourKey, pricesInHour]) => {
      pricesInHour.sort((a, b) => a.timestamp.toMillis() - b.timestamp.toMillis());
      return {
        timestamp: DateTime.fromISO(hourKey),
        open: pricesInHour[0].price,
        high: Math.max(...pricesInHour.map(p => p.price)),
        low: Math.min(...pricesInHour.map(p => p.price)),
        close: pricesInHour[pricesInHour.length - 1].price,
      };
    })
    .sort((a, b) => a.timestamp.toMillis() - b.timestamp.toMillis());
}

const ohlcData = computed<OHLCDataPoint[]>(() => {
  if (!priceData.value) return [];

  // Show last 24 hours (96 points at 15-min resolution)
  const last24Hours = priceData.value.prices.slice(-96);
  return aggregateToHourlyOHLC(last24Hours);
});

// Fetch data on mount
onMounted(async () => {
  try {
    loading.value = true;
    // In a real app, this would be an API call
    const data = getMockSiteData(props.siteId);
    if (data) {
      priceData.value = data.electricityPrices;
    }
  } finally {
    loading.value = false;
  }
});
</script>
