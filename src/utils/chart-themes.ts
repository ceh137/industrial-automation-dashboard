/**
 * Dark Industrial Theme for ECharts
 * Uses actual RGB colors since ECharts doesn't support CSS variables
 */

export const darkIndustrialTheme = {
    // Background and text colors
    backgroundColor: 'transparent',
    textStyle: {
        color: 'rgb(250, 250, 250)',
        fontFamily: 'system-ui, -apple-system, sans-serif',
    },

    // Color palette for charts
    color: [
        'rgb(59, 130, 246)', // Blue
        'rgb(34, 197, 94)', // Green
        'rgb(234, 179, 8)', // Yellow
        'rgb(249, 115, 22)', // Orange
        'rgb(168, 85, 247)', // Purple
    ],

    // Grid styling
    grid: {
        borderColor: 'rgba(255, 255, 255, 0.1)',
        backgroundColor: 'transparent',
    },

    // Axis styling
    categoryAxis: {
        axisLine: {
            lineStyle: {
                color: 'rgba(255, 255, 255, 0.1)',
            },
        },
        axisTick: {
            lineStyle: {
                color: 'rgba(255, 255, 255, 0.1)',
            },
        },
        axisLabel: {
            color: 'rgb(161, 161, 170)',
        },
        splitLine: {
            lineStyle: {
                color: 'rgba(255, 255, 255, 0.1)',
                opacity: 0.3,
            },
        },
    },

    valueAxis: {
        axisLine: {
            lineStyle: {
                color: 'rgba(255, 255, 255, 0.1)',
            },
        },
        axisTick: {
            lineStyle: {
                color: 'rgba(255, 255, 255, 0.1)',
            },
        },
        axisLabel: {
            color: 'rgb(161, 161, 170)',
        },
        splitLine: {
            lineStyle: {
                color: 'rgba(255, 255, 255, 0.1)',
                opacity: 0.3,
            },
        },
    },

    // Tooltip styling
    tooltip: {
        backgroundColor: 'rgb(39, 39, 42)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        textStyle: {
            color: 'rgb(250, 250, 250)',
        },
    },

    // Legend styling
    legend: {
        textStyle: {
            color: 'rgb(250, 250, 250)',
        },
    },
}

export function getGridStyle() {
    return {
        top: '15%',
        left: '3%',
        right: '4%',
        bottom: '10%',
        containLabel: true,
    }
}

export function getTooltipStyle() {
    return {
        trigger: 'axis' as const,
        backgroundColor: 'hsl(var(--card))',
        borderColor: 'hsl(var(--border))',
        borderWidth: 1,
        textStyle: {
            color: 'hsl(var(--foreground))',
        },
        axisPointer: {
            type: 'cross' as const,
            crossStyle: {
                color: 'hsl(var(--muted-foreground))',
            },
        },
    }
}
