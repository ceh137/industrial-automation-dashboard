<script setup lang="ts">
import type { Site } from '@/models'
import { ArrowLeft, Container, RotateCcw } from 'lucide-vue-next'

import { Button } from '@/components/ui/button'
import Skeleton from '@/components/ui/skeleton/Skeleton.vue'

defineProps<{
    isLoading: boolean
    site?: Site
}>()

const emit = defineEmits<{
    refresh: []
    openAssetsSheet: []
}>()

function onRefresh() {
    emit('refresh')
}

function openAssetsSheet() {
    emit('openAssetsSheet')
}
</script>

<template>
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
            <div class="flex items-center gap-2 mb-2">
                <router-link
                    to="/"
                    class="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center"
                >
                    <ArrowLeft class="text-xs" />
                    All Sites
                </router-link>
            </div>
            <Skeleton v-if="isLoading" class="h-8 sm:h-9 w-full max-w-xs mb-2" />
            <h1 v-else class="text-2xl sm:text-3xl font-bold">
                {{ site?.name }}
            </h1>
            <Skeleton v-if="isLoading" class="h-4 sm:h-5 w-full max-w-xs" />
            <p v-else class="text-muted-foreground mt-1">
                Real-time monitoring and control
            </p>
        </div>

        <div class="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <Button variant="outline" size="icon" @click="onRefresh">
                <RotateCcw />
            </Button>
            <Button variant="outline" size="sm" @click="openAssetsSheet">
                <Container class="sm:mr-2" />
                <span class="hidden sm:inline">Assets</span>
            </Button>
        </div>
    </div>
</template>
