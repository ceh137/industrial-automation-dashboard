/**
 * Dashboard-specific type definitions
 */

import type { Asset } from '@/models/models';

/**
 * Time range options for dashboard views
 */
export type TimeRange = '24h' | '7d' | '30d';

/**
 * Alert severity levels
 */
export type AlertLevel = 'normal' | 'warning' | 'critical';

/**
 * Asset editor state
 */
export interface AssetEditorState {
  expandedAssetId: string | null;
  editingAsset: Asset | null;
}

/**
 * Dashboard view mode
 */
export type DashboardView = 'overview' | 'assets' | 'costs' | 'storage';
