/**
 * Get computed color values from CSS variables
 * ECharts doesn't support CSS variables directly, so we need to compute them
 */

export function getChartColors(): string[] {
  // Define bright colors that work well in dark mode
  return [
    'rgb(59, 130, 246)',   // Blue (chart-1)
    'rgb(34, 197, 94)',    // Green (chart-2)
    'rgb(234, 179, 8)',    // Yellow (chart-3)
    'rgb(249, 115, 22)',   // Orange (chart-4)
    'rgb(168, 85, 247)',   // Purple (chart-5)
  ];
}

export function getChartColor(index: number): string {
  const colors = getChartColors();
  return colors[index % colors.length];
}

// Specific colors for different chart types
export const CHART_COLORS = {
  primary: 'rgb(59, 130, 246)',      // Blue
  success: 'rgb(34, 197, 94)',       // Green
  warning: 'rgb(234, 179, 8)',       // Yellow
  danger: 'rgb(239, 68, 68)',        // Red
  info: 'rgb(14, 165, 233)',         // Cyan
  purple: 'rgb(168, 85, 247)',       // Purple
  orange: 'rgb(249, 115, 22)',       // Orange
  teal: 'rgb(20, 184, 166)',         // Teal
};

// Get CSS variable value from the DOM
export function getCssVariable(variable: string): string {
  if (typeof window === 'undefined') return '';
  return getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
}
