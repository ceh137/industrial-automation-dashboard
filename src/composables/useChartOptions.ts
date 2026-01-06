import type { EChartsOption } from 'echarts'
import type { Ref } from 'vue'
import { DateTime } from 'luxon'
import { computed } from 'vue'
import { darkIndustrialTheme } from '@/utils/chart-themes'

export interface TimeSeriesDataPoint {
    timestamp: DateTime
    value: number
}

export interface ChartSeries {
    name: string
    data: TimeSeriesDataPoint[]
    type?: 'line' | 'bar' | 'area'
    lineStyle?: 'solid' | 'dashed'
    color?: string
    stack?: string
    barGap?: string
}

export function useChartOptions(config: {
    series: Ref<ChartSeries[]>
    title?: Ref<string | undefined>
    yAxisLabel?: Ref<string | undefined>
    showLegend?: Ref<boolean>
    enableZoom?: Ref<boolean>
}) {
    const options = computed<EChartsOption>(() => {
        const seriesData = config.series.value
        const enableZoom = config.enableZoom?.value ?? true

        return {
            ...darkIndustrialTheme,
            title: config.title?.value
                ? {
                        text: config.title.value,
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
                trigger: 'axis' as const,
                backgroundColor: 'rgb(39, 39, 42)',
                borderColor: 'rgba(255, 255, 255, 0.1)',
                borderWidth: 1,
                textStyle: {
                    color: 'rgb(250, 250, 250)',
                },
                appendToBody: true,
                confine: false,
                axisPointer: {
                    type: 'cross' as const,
                    crossStyle: {
                        color: 'rgba(255, 255, 255, 0.3)',
                        opacity: 0.5,
                    },
                    lineStyle: {
                        color: 'rgba(255, 255, 255, 0.3)',
                        type: 'dashed' as const,
                        opacity: 0.5,
                    },
                    axis: 'auto',
                },
                formatter: (params: any) => {
                    if (Array.isArray(params) && params.length > 0) {
                        const time = DateTime.fromMillis(params[0].data[0]).toFormat('MMM dd, HH:mm')
                        let result = `<div style="font-weight: bold; margin-bottom: 8px; color: rgb(250, 250, 250); font-size: 13px;">${time}</div>`

                        // Explicitly show all series, even if some don't have data at this point
                        params.forEach((param) => {
                            if (param.data && param.data[1] !== undefined && param.data[1] !== null) {
                                const value = param.data[1].toFixed(2)
                                result += `<div style="display: flex; justify-content: space-between; gap: 24px; margin-top: 4px; font-size: 12px;">
                  <span style="color: rgb(161, 161, 170);">${param.marker} ${param.seriesName}:</span>
                  <strong style="color: rgb(250, 250, 250);">${value} ${config.yAxisLabel?.value || ''}</strong>
                </div>`
                            }
                        })
                        return result
                    }
                    return ''
                },
            },
            legend: {
                show: config.showLegend?.value ?? true,
                data: seriesData.map(s => s.name),
                textStyle: {
                    color: 'rgb(250, 250, 250)',
                    fontSize: 12,
                },
                top: config.title?.value ? 30 : 0,
                left: '10%',
                itemGap: 20,
            },
            grid: {
                top: config.title?.value ? 70 : 80,
                left: 60,
                right: 40,
                bottom: enableZoom ? 80 : 50,
                containLabel: false,
            },
            dataZoom: enableZoom
                ? [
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
                            filterMode: 'empty',
                            zoomOnMouseWheel: 'ctrl', // Zoom only when holding Ctrl key
                            moveOnMouseWheel: true, // Pan freely with scroll/touchpad
                            moveOnMouseMove: true, // Enable drag to pan
                            throttle: 100, // Update frequency
                            minSpan: 10, // Minimum zoom level (10% of data)
                            maxSpan: 100, // Maximum zoom level (100% of data)
                            zoomLock: false,
                        },
                    ]
                : undefined,
            xAxis: {
                type: 'time' as const,
                axisLabel: {
                    color: 'rgb(161, 161, 170)',
                    fontSize: 11,
                    formatter: (value: number) => {
                        const dt = DateTime.fromMillis(value)
                        return dt.toFormat('HH:mm\nMMM dd')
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
                        type: 'dashed' as const,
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
                type: 'value' as const,
                name: config.yAxisLabel?.value || '',
                nameTextStyle: {
                    color: 'rgb(161, 161, 170)',
                    fontSize: 12,
                    padding: [0, 0, 0, 0],
                },
                nameLocation: 'end' as const,
                nameGap: 10,
                axisLabel: {
                    color: 'rgb(161, 161, 170)',
                    fontSize: 11,
                    formatter: (value: number) => {
                        if (value >= 1000)
                            return `${(value / 1000).toFixed(1)}k`
                        return value.toFixed(1)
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
                        type: 'dashed' as const,
                    },
                },
                axisTick: {
                    show: true,
                    lineStyle: {
                        color: 'rgba(255, 255, 255, 0.2)',
                    },
                },
            },
            series: seriesData.map((series, index) => {
                // Convert 'area' to 'line' since ECharts doesn't have 'area' type
                const chartType = series.type === 'area' ? 'line' : (series.type || 'line')

                return {
                    name: series.name,
                    type: chartType as 'line' | 'bar',
                    data: series.data.map(d => [d.timestamp.toMillis(), d.value]),
                    smooth: true,
                    stack: series.stack,
                    barGap: series.barGap !== undefined ? series.barGap : (index === 0 && chartType === 'bar' ? '-100%' : undefined),
                    barWidth: chartType === 'bar' ? '60%' : undefined,
                    barMaxWidth: chartType === 'bar' ? 50 : undefined,
                    lineStyle: {
                        width: 2.5,
                        type: (series.lineStyle || 'solid') as 'solid' | 'dashed',
                    },
                    itemStyle: {
                        color: series.color,
                    },
                    symbolSize: 6,
                    symbol: 'circle',
                    showSymbol: false,
                    areaStyle: series.type === 'area'
                            ? {
                                    opacity: 0.2,
                                }
                            : undefined,
                                emphasis: {
                                    focus: 'series' as const,
                                    itemStyle: {
                                        borderWidth: 2,
                                        borderColor: '#fff',
                                    },
                                    lineStyle: {
                                        width: 3,
                                    },
                                    areaStyle:
                          series.type === 'area'
                              ? {
                                      opacity: 0.2,
                                  }
                              : undefined,
                                },
                            }
            }),
        }
    })

    return {
        options,
    }
}
