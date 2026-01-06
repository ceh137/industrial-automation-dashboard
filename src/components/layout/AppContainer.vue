<script setup lang="ts">
import AppHeader from './AppHeader.vue'

defineProps<{
    subtitle?: string
}>()
</script>

<template>
    <div class="min-h-screen bg-background flex flex-col ">
        <AppHeader :subtitle="subtitle">
            <template #actions>
                <slot name="header-actions" />
            </template>
        </AppHeader>

        <main class="flex-1 container w-full mx-auto px-4 py-6">
            <slot />
        </main>
    </div>
</template>
