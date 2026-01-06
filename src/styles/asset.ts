import type { Component } from 'vue'
import { Container, Flame, Fuel, Network, Zap } from 'lucide-vue-next'
import { AssetType } from '@/models'

export interface AssetStyle {
    icon: Component
    iconColor: string
    borderColor: string
}

export function getAssetStyle(assetType: AssetType): AssetStyle {
    switch (assetType) {
        case AssetType.ELECTRIC_BOILER:
            return {
                icon: Zap,
                iconColor: 'text-yellow-500',
                borderColor: 'border-l-yellow-500',
            }
        case AssetType.GAS_BOILER:
            return {
                icon: Flame,
                iconColor: 'text-orange-500',
                borderColor: 'border-l-orange-500',
            }
        case AssetType.OIL_BOILER:
            return {
                icon: Fuel,
                iconColor: 'text-amber-600',
                borderColor: 'border-l-amber-600',
            }
        case AssetType.HEAT_STORAGE:
            return {
                icon: Container,
                iconColor: 'text-blue-500',
                borderColor: 'border-l-blue-500',
            }
        case AssetType.DISTRICT_HEATING_NETWORK:
            return {
                icon: Network,
                iconColor: 'text-purple-500',
                borderColor: 'border-l-purple-500',
            }
        default:
            return {
                icon: Container,
                iconColor: 'text-gray-500',
                borderColor: 'border-l-gray-500',
            }
    }
}
