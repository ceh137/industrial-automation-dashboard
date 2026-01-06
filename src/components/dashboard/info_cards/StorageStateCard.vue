<script setup lang="ts">
import type { Asset } from '@/models/models.ts'
import { DateTime, Duration } from 'luxon'
import { computed, ref } from 'vue'
import StorageStateCardTab from '@/components/dashboard/info_cards/StorageStateCardTab.vue'
import ApiErrorAlert from '@/components/errors/ApiErrorAlert.vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useStorageStateData, useStorageStateHistoricalData } from '@/composables/useStorageStateData.ts'

const props = defineProps<{
    assets: Asset[]
}>()

const startDate = ref(DateTime.now().minus(Duration.fromObject({ days: 7 })))
const endDate = ref(DateTime.now())

const {
    isLoading,
    isError,
    errors,
    data: storageStateData,
} = useStorageStateData(props.assets)

const {
    isLoading: isHistoricalLoading,
    errors: historicalErrors,
    data: storageStateHistoricalData,
} = useStorageStateHistoricalData(props.assets, startDate, endDate)

const firstError = computed(() => {
    const errorValues = Object.values(errors.value || {})
    return errorValues.length > 0 ? errorValues[0] : null
})
</script>

<template>
    <Card>
        <CardHeader>
            <CardTitle>Storage State</CardTitle>
            <CardDescription>Current storage level and alerts</CardDescription>
        </CardHeader>
        <CardContent>
            <div v-if="isLoading" class="space-y-4">
                <div class="flex gap-2">
                    <Skeleton v-for="i in assets.length" :key="i" class="h-9 w-24" />
                </div>
                <div class="space-y-4">
                    <div class="flex justify-center">
                        <Skeleton class="h-[250px] w-[250px] rounded-full" />
                    </div>
                    <Skeleton v-if="isHistoricalLoading" class="w-full h-[400px]" />

                    <div class="space-y-2">
                        <Skeleton class="h-4 w-full" />
                        <Skeleton class="h-4 w-full" />
                    </div>
                </div>
            </div>

            <ApiErrorAlert v-else-if="isError && firstError" :error="firstError" />

            <div v-else-if="assets.length === 0" class="flex items-center justify-center h-[420px] text-muted-foreground">
                <div class="text-center">
                    <p class="text-sm">
                        No storage assets available
                    </p>
                </div>
            </div>

            <Tabs v-else-if="assets" :default-value="assets[0]?.id">
                <TabsList class="flex flex-wrap gap-1 h-auto w-fit">
                    <TabsTrigger
                        v-for="asset in assets"
                        :key="asset.id"
                        :value="asset.id"
                        class="text-xs"
                    >
                        <span class="truncate block">{{ asset.name }}</span>
                    </TabsTrigger>
                </TabsList>
                <TabsContent
                    v-for="(value, key) in storageStateData"
                    :key="key"
                    :value="key"
                >
                    <StorageStateCardTab
                        :key="key"
                        :storage-state="value"
                        :historical-state="storageStateHistoricalData[key]"
                        :is-historical-loading="isHistoricalLoading"
                        :historical-error="historicalErrors[key]"
                    />
                </TabsContent>
            </Tabs>
        </CardContent>
    </Card>
</template>
