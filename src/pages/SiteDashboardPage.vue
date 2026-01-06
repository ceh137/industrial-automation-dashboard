<script setup lang="ts">
import type { Asset } from '@/models'
import { computed, ref } from 'vue'
import { getSiteDetail } from '@/api'
import AssetsSheet from '@/components/dashboard/assets/AssetsSheet.vue'
import ElectricityPriceCard from '@/components/dashboard/info_cards/ElectricityPriceCard.vue'
import HeatConsumptionCard from '@/components/dashboard/info_cards/HeatConsumptionCard.vue'
import HeatProductionCard from '@/components/dashboard/info_cards/HeatProductionCard.vue'
import StorageChargeDischargeCard from '@/components/dashboard/info_cards/StorageChargeDischargeCard.vue'
import StorageStateCard from '@/components/dashboard/info_cards/StorageStateCard.vue'
import DashboardHeader from '@/components/dashboard/DashboardHeader.vue'
import ApiErrorAlert from '@/components/errors/ApiErrorAlert.vue'
import AppContainer from '@/components/layout/AppContainer.vue'
import { Skeleton } from '@/components/ui/skeleton'
import { useApiRequest } from '@/composables/useApiRequest.ts'
import { AssetType } from '@/models'

const props = defineProps<{
    siteId: string
}>()

const openAssetsSheet = ref(false)

const {
    isLoading: isSiteLoading,
    isError: isSiteError,
    error: siteError,
    data: siteData,
    refetch,
} = useApiRequest(() => getSiteDetail(props.siteId))

const heatProducingAssets = computed(() => {
    if (!siteData.value) {
        return []
    }
    return siteData.value?.assets.filter((asset: Asset) => {
        return [AssetType.GAS_BOILER, AssetType.OIL_BOILER, AssetType.ELECTRIC_BOILER].includes(asset.type)
    })
})

const storageAssets = computed(() => {
    if (!siteData.value) {
        return []
    }
    return siteData.value?.assets.filter((asset: Asset) => {
        return [AssetType.HEAT_STORAGE].includes(asset.type)
    })
})

const heatConsumingAssets = computed(() => {
    if (!siteData.value) {
        return []
    }
    return siteData.value.assets.filter((asset: Asset) => {
        return [AssetType.HEAT_STORAGE, AssetType.DISTRICT_HEATING_NETWORK].includes(asset.type)
    })
})
</script>

<template>
    <AppContainer>
        <!-- Dashboard Content -->
        <div class="space-y-6">
            <DashboardHeader
                :is-loading="isSiteLoading"
                :site="siteData?.site"
                @refresh="refetch"
                @open-assets-sheet="openAssetsSheet = true"
            />

            <AssetsSheet v-model:open="openAssetsSheet" :site-id="siteId" @asset-updated="refetch" />

            <div v-if="isSiteError">
                <ApiErrorAlert :error="siteError" />
            </div>

            <div v-if="!isSiteError" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div class="col-span-2">
                    <Skeleton v-if="isSiteLoading" class="h-[660px] w-full" />
                    <HeatProductionCard v-else :assets="heatProducingAssets" />
                </div>

                <div class="row-span-2">
                    <Skeleton v-if="isSiteLoading" class="h-full w-full" />
                    <StorageStateCard v-else :assets="storageAssets" />
                </div>

                <div class="col-span-2">
                    <Skeleton v-if="isSiteLoading" class="h-[540px] w-full" />
                    <HeatConsumptionCard v-else :assets="heatConsumingAssets" />
                </div>

                <div class="col-span-2">
                    <Skeleton v-if="isSiteLoading" class="h-[540px] w-full" />
                    <ElectricityPriceCard v-else />
                </div>

                <div class="col-span-2">
                    <Skeleton v-if="isSiteLoading" class="h-[540px] w-full" />
                    <StorageChargeDischargeCard v-else :assets="storageAssets" />
                </div>
            </div>
        </div>
    </AppContainer>
</template>
