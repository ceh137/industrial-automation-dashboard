<script setup lang="ts">
defineProps<{
    subtitle?: string
}>()
</script>

<template>
    <header class="border-b border-border bg-card">
        <div class="container mx-auto px-3 sm:px-4 py-3 sm:py-4 flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
                <router-link to="/" class="text-sm sm:text-xl font-bold text-foreground hover:text-primary transition-colors truncate">
                    Industrial Heat Optimization
                </router-link>
                <span v-if="subtitle" class="text-xs sm:text-sm text-muted-foreground hidden sm:inline">{{ subtitle }}</span>
            </div>

            <div class="flex items-center gap-2 sm:gap-4 flex-shrink-0">
                <slot name="actions" />
            </div>
        </div>
    </header>
</template>
