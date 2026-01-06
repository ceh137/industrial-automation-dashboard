<script setup lang="ts">
import { getSites } from '@/api'
import ApiErrorAlert from '@/components/errors/ApiErrorAlert.vue'
import AppContainer from '@/components/layout/AppContainer.vue'
import SiteCard from '@/components/sites/SiteCard.vue'
import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useApiRequest } from '@/composables/useApiRequest.ts'

const {
    isLoading,
    isError,
    error,
    data,
} = useApiRequest(() => getSites())
</script>

<template>
    <AppContainer subtitle="Select a site to view dashboard">
        <div class="space-y-6">
            <div class="flex items-center justify-between">
                <div>
                    <h1 class="text-3xl font-bold">
                        Industrial Sites
                    </h1>
                    <p class="text-muted-foreground mt-1">
                        Select a site to monitor assets and production
                    </p>
                </div>
            </div>

            <div v-if="isLoading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                <Card v-for="i in 4" :key="i" class="p-6">
                    <Skeleton class="h-8 w-3/4 mb-4" />
                    <Skeleton class="h-4 w-full mb-2" />
                    <Skeleton class="h-4 w-2/3" />
                </Card>
            </div>

            <ApiErrorAlert v-else-if="isError" :error />

            <div
                v-else-if="data && data.sites.length > 0"
                class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            >
                <SiteCard v-for="site in data.sites" :key="site.id" :site="site" />
            </div>

            <div v-else-if="!isLoading" class="text-center py-12">
                <p class="text-muted-foreground">
                    No sites available
                </p>
            </div>
        </div>
    </AppContainer>
</template>
