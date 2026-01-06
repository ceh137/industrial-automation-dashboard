<script setup lang="ts">
import type { Asset } from '@/models'
import { computed, ref } from 'vue'
import { getSiteDetail } from '@/api'
import AssetsSheet from '@/components/dashboard/assets/AssetsSheet.vue'
import ElectricityPriceCard from '@/components/dashboard/cards/ElectricityPriceCard.vue'
import HeatConsumptionCard from '@/components/dashboard/cards/HeatConsumptionCard.vue'
import HeatProductionCard from '@/components/dashboard/cards/HeatProductionCard.vue'
import StorageChargeDischargeCard from '@/components/dashboard/cards/StorageChargeDischargeCard.vue'
import StorageStateCard from '@/components/dashboard/cards/StorageStateCard.vue'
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
    return siteData.value?.assets.filter((asset: Asset) => {
        return [AssetType.GAS_BOILER, AssetType.OIL_BOILER, AssetType.ELECTRIC_BOILER].includes(asset.type)
    })
})

const storageAssets = computed(() => {
    return siteData.value?.assets.filter((asset: Asset) => {
        return [AssetType.HEAT_STORAGE].includes(asset.type)
    })
})

const heatConsumingAssets = computed(() => {
    return siteData.value?.assets.filter((asset: Asset) => {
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

            <!-- Main Dashboard Grid -->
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

                <!-- Cost Tracking -->
                <!--        <Card> -->
                <!--          <CardHeader> -->
                <!--            <CardTitle>Cost Tracking</CardTitle> -->
                <!--            <CardDescription>Real-time production costs</CardDescription> -->
                <!--          </CardHeader> -->
                <!--          <CardContent> -->
                <!--            <CostTrackingCard :cost-summary="costSummary" /> -->
                <!--          </CardContent> -->
                <!--        </Card> -->

                <!--        &lt;!&ndash; Consumption Chart &ndash;&gt; -->
                <!--        <Card> -->
                <!--          <CardHeader> -->
                <!--            <CardTitle>Heat Consumption</CardTitle> -->
                <!--            <CardDescription>Actual vs forecast</CardDescription> -->
                <!--          </CardHeader> -->
                <!--          <CardContent> -->
                <!--            <ConsumptionChartContainer -->
                <!--              :site-id="siteId" -->
                <!--              height="400px" -->
                <!--            /> -->
                <!--          </CardContent> -->
                <!--        </Card> -->

                <!--        &lt;!&ndash; Storage Alert & State &ndash;&gt; -->

                <!--        &lt;!&ndash; Storage State History Chart &ndash;&gt; -->
                <!--        <Card v-if="data.storageHistory.length > 0" class="md:col-span-2"> -->
                <!--          <CardHeader> -->
                <!--            <CardTitle>Storage State - Last 48h</CardTitle> -->
                <!--            <CardDescription>Historical storage level trend</CardDescription> -->
                <!--          </CardHeader> -->
                <!--          <CardContent> -->
                <!--            <StorageStateChartContainer :site-id="siteId" height="400px" /> -->
                <!--          </CardContent> -->
                <!--        </Card> -->

                <!--        &lt;!&ndash; Electricity Price Chart &ndash;&gt; -->

                <!--        &lt;!&ndash; Assets List (full width) &ndash;&gt; -->
                <!--        <Card class="md:col-span-2 lg:col-span-3"> -->
                <!--          <CardHeader> -->
                <!--            <CardTitle>Assets ({{ data.assets.length }})</CardTitle> -->
                <!--            <CardDescription>Click an asset card to edit its parameters</CardDescription> -->
                <!--          </CardHeader> -->
                <!--          <CardContent> -->
                <!--            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"> -->
                <!--              <template v-for="asset in data.assets" :key="asset.id"> -->
                <!--                &lt;!&ndash; Show expanded form if this asset is being edited &ndash;&gt; -->
                <!--                <AssetCardExpanded -->
                <!--                  v-if="assetEditor.isExpanded(asset.id)" -->
                <!--                  :asset="asset" -->
                <!--                  @save="(update) => assetEditor.saveAsset(asset.id, update)" -->
                <!--                  @cancel="assetEditor.cancelEdit" -->
                <!--                /> -->
                <!--                &lt;!&ndash; Otherwise show collapsed card &ndash;&gt; -->
                <!--                <AssetCard -->
                <!--                  v-else -->
                <!--                  :asset="asset" -->
                <!--                  :expanded="assetEditor.isExpanded(asset.id)" -->
                <!--                  @toggle="assetEditor.toggleAsset(asset.id, asset)" -->
                <!--                /> -->
                <!--              </template> -->
                <!--            </div> -->
                <!--          </CardContent> -->
                <!--        </Card> -->
            </div>
        </div>
    </AppContainer>
</template>
