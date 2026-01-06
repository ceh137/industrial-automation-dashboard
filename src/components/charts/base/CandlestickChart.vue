<template>
  <div :style="{ height }">
    <VChart :option="chartOptions" autoresize />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import VChart from 'vue-echarts';
import type { EChartsOption } from 'echarts';
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { CandlestickChart } from 'echarts/charts';
import {
  GridComponent,
  TooltipComponent,
  DataZoomComponent,
  AxisPointerComponent,
} from 'echarts/components';
import { CHART_COLORS } from '@/utils/chart-colors';
import { DateTime } from 'luxon';

use([
  CanvasRenderer,
  CandlestickChart,
  GridComponent,
  TooltipComponent,
  DataZoomComponent,
  AxisPointerComponent,
]);

export interface OHLCDataPoint {
  timestamp: DateTime;
  open: number;
  high: number;
  low: number;
  close: number;
}

const props = withDefaults(
  defineProps<{
    data: OHLCDataPoint[];
    yAxisLabel?: string;
    height?: string;
    title?: string;
  }>(),
  {
    height: '400px',
    yAxisLabel: '',
    title: '',
  }
);

const chartOptions = computed<EChartsOption>(() => {
  return {
    backgroundColor: 'transparent',
    title: props.title
      ? {
          text: props.title,
          textStyle: {
            color: 'rgb(250, 250, 250)',
            fontSize: 16,
            fontWeight: 'bold',
          },
          left: 'left',
          top: 0,
        }
      : undefined,
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgb(39, 39, 42)',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      borderWidth: 1,
      textStyle: {
        color: 'rgb(250, 250, 250)',
      },
      axisPointer: {
        type: 'cross',
        crossStyle: {
          color: 'rgba(255, 255, 255, 0.3)',
          opacity: 0.5,
        },
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.3)',
          type: 'dashed',
          opacity: 0.5,
        },
      },
      formatter: (params: any) => {
        if (Array.isArray(params) && params[0]) {
          const param = params[0];
          const time = DateTime.fromMillis(param.data[0]).toFormat('MMM dd, HH:mm');
          const [, open, close, low, high] = param.data;
          return `<div style="font-weight: bold; margin-bottom: 8px; color: rgb(250, 250, 250); font-size: 13px;">${time}</div>
            <div style="font-size: 12px; color: rgb(161, 161, 170);">
              <div style="margin-top: 4px;">Open: <strong style="color: rgb(250, 250, 250);">${open.toFixed(2)} ${props.yAxisLabel}</strong></div>
              <div style="margin-top: 4px;">High: <strong style="color: rgb(34, 197, 94);">${high.toFixed(2)} ${props.yAxisLabel}</strong></div>
              <div style="margin-top: 4px;">Low: <strong style="color: rgb(239, 68, 68);">${low.toFixed(2)} ${props.yAxisLabel}</strong></div>
              <div style="margin-top: 4px;">Close: <strong style="color: rgb(250, 250, 250);">${close.toFixed(2)} ${props.yAxisLabel}</strong></div>
            </div>`;
        }
        return '';
      },
    },
    grid: {
      top: props.title ? 70 : 50,
      left: 60,
      right: 40,
      bottom: 80,
      containLabel: false,
    },
    dataZoom: [
      {
        type: 'slider',
        show: true,
        xAxisIndex: 0,
        start: 0,
        end: 100,
        bottom: 10,
        height: 22,
        handleSize: '100%',
        filterMode: 'none',
        textStyle: {
          color: 'rgb(161, 161, 170)',
          fontSize: 11,
        },
        borderColor: 'rgba(255, 255, 255, 0.1)',
        backgroundColor: 'rgba(39, 39, 42, 0.5)',
        fillerColor: 'rgba(59, 130, 246, 0.2)',
        handleStyle: {
          color: 'rgb(59, 130, 246)',
          borderColor: 'rgb(255, 255, 255)',
          borderWidth: 1,
        },
        dataBackground: {
          lineStyle: {
            color: 'rgba(161, 161, 170, 0.3)',
          },
          areaStyle: {
            color: 'rgba(161, 161, 170, 0.1)',
          },
        },
        selectedDataBackground: {
          lineStyle: {
            color: 'rgba(59, 130, 246, 0.5)',
          },
          areaStyle: {
            color: 'rgba(59, 130, 246, 0.2)',
          },
        },
      },
      {
        type: 'inside',
        xAxisIndex: 0,
        start: 0,
        end: 100,
        filterMode: 'empty',
        zoomOnMouseWheel: 'ctrl', // Zoom only when holding Ctrl key
        moveOnMouseWheel: true, // Pan freely with scroll/touchpad
        moveOnMouseMove: true, // Enable drag to pan
        throttle: 100, // Update frequency
        minSpan: 10, // Minimum zoom level (10% of data)
        maxSpan: 100, // Maximum zoom level (100% of data)
        zoomLock: false,
      },
    ],
    xAxis: {
      type: 'time',
      axisLabel: {
        color: 'rgb(161, 161, 170)',
        fontSize: 11,
        formatter: (value: number) => {
          const dt = DateTime.fromMillis(value);
          return dt.toFormat('HH:mm\nMMM dd');
        },
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.2)',
        },
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.1)',
          opacity: 0.5,
          type: 'dashed',
        },
      },
      axisTick: {
        show: true,
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.2)',
        },
      },
    },
    yAxis: {
      type: 'value',
      name: props.yAxisLabel,
      nameTextStyle: {
        color: 'rgb(161, 161, 170)',
        fontSize: 12,
        padding: [0, 0, 0, 0],
      },
      nameLocation: 'end',
      nameGap: 10,
      axisLabel: {
        color: 'rgb(161, 161, 170)',
        fontSize: 11,
        formatter: (value: number) => {
          if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
          return value.toFixed(0);
        },
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.2)',
        },
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.1)',
          opacity: 0.5,
          type: 'dashed',
        },
      },
      axisTick: {
        show: true,
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.2)',
        },
      },
    },
    series: [
      {
        type: 'candlestick',
        data: props.data.map(d => [
          d.timestamp.toMillis(),
          d.open,
          d.close,
          d.low,
          d.high,
        ]),
        itemStyle: {
          color: CHART_COLORS.success, // Green for up
          color0: CHART_COLORS.danger, // Red for down
          borderColor: CHART_COLORS.success,
          borderColor0: CHART_COLORS.danger,
          borderWidth: 1.5,
        },
        emphasis: {
          itemStyle: {
            borderWidth: 2,
          },
        },
      },
    ],
  };
});
</script>
