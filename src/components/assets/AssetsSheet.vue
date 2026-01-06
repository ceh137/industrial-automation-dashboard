<script setup lang="ts">
import type { Asset } from '@/models'
import { watch } from 'vue'
import { getAssets } from '@/api'
import AssetCard from '@/components/assets/AssetCard.vue'
import ApiErrorAlert from '@/components/errors/ApiErrorAlert.vue'
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet'
import { useApiRequest } from '@/composables/useApiRequest.ts'
import Skeleton from '../ui/skeleton/Skeleton.vue'

const props = defineProps<{
    siteId: string
}>()

const emit = defineEmits<{
    assetUpdated: [Asset]
}>()

const open = defineModel<boolean>('open', { required: true })

const {
    isLoading,
    isError,
    error,
    data,
    refetch,
} = useApiRequest(() => getAssets(props.siteId), { immediate: false })

watch(open, (val) => {
    if (val) {
        refetch()
    }
})

function onAssetUpdated(asset: Asset) {
    // here we can set store prop value or just reload the data on dashboard
    // latter is usually better when there is not a lot of data and it won't be detrimental to UX
    // refetch assets for the sidebar
    refetch()
    emit('assetUpdated', asset)
}
</script>

<template>
    <Sheet v-model:open="open">
        <SheetContent side="right" class="w-full sm:min-w-[600px] sm:max-w-2xl">
            <SheetHeader>
                <SheetTitle>Assets</SheetTitle>
                <SheetDescription>
                    View and manage your heat production assets
                </SheetDescription>
            </SheetHeader>

            <div class="px-4 mt-6 space-y-4">
                <template v-if="isLoading">
                    <div
                        v-for="i in 3"
                        :key="i"
                        class="border rounded-lg border-l-4 border-l-gray-300 overflow-hidden"
                    >
                        <div class="p-4">
                            <div class="flex items-start justify-between mb-3">
                                <div class="flex-1 space-y-2">
                                    <Skeleton class="h-5 w-48" />
                                    <Skeleton class="h-4 w-32" />
                                </div>
                                <Skeleton class="w-6 h-6 rounded" />
                            </div>

                            <div class="grid grid-cols-3 gap-4 mt-4">
                                <div class="space-y-1">
                                    <Skeleton class="h-3 w-16" />
                                    <Skeleton class="h-4 w-20" />
                                </div>
                                <div class="space-y-1">
                                    <Skeleton class="h-3 w-16" />
                                    <Skeleton class="h-4 w-16" />
                                </div>
                                <div class="space-y-1">
                                    <Skeleton class="h-3 w-12" />
                                    <Skeleton class="h-4 w-24" />
                                </div>
                            </div>
                        </div>
                    </div>
                </template>

                <ApiErrorAlert v-else-if="isError" :error="error" />

                <template v-else-if="data">
                    <AssetCard
                        v-for="asset in data.assets"
                        :key="asset.id"
                        :asset="asset"
                        @updated="onAssetUpdated"
                    />
                </template>
            </div>
        </SheetContent>
    </Sheet>
</template>

<style scoped>

</style>
