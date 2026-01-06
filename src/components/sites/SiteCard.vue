<script setup lang="ts">
import type { Site } from '@/models'
import { Building2, ChevronRight } from 'lucide-vue-next'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

defineProps<{
    site: Site
}>()
</script>

<template>
    <router-link
        :to="{
            name: 'site-dashboard',
            params: {
                siteId: site.id,
            },
        }"
    >
        <Card class="cursor-pointer hover:bg-accent/50 transition-all hover:shadow-md">
            <CardHeader class="pb-3">
                <div class="flex items-start justify-between">
                    <div class="flex items-center gap-3">
                        <div class="p-2 rounded-lg bg-primary/10">
                            <Building2 class="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <CardTitle class="text-lg">
                                {{ site.name }}
                            </CardTitle>
                            <CardDescription class="text-xs mt-1">
                                {{ site.asset_ids.length }} assets
                            </CardDescription>
                        </div>
                    </div>
                    <ChevronRight class="w-5 h-5 text-muted-foreground" />
                </div>
            </CardHeader>
        </Card>
    </router-link>
</template>

<style scoped>

</style>
