<script setup lang="ts">
defineProps<{
    subtitle?: string
}>()
</script>

<template>
    <header class="border-b border-border bg-card">
        <div class="container mx-auto px-4 py-4 flex items-center justify-between">
            <div class="flex items-center gap-4">
                <router-link to="/" class="text-xl font-bold text-foreground hover:text-primary transition-colors">
                    Industrial Heat Optimization Software
                </router-link>
                <span v-if="subtitle" class="text-sm text-muted-foreground">{{ subtitle }}</span>
            </div>

            <div class="flex items-center gap-4">
                <slot name="actions" />
            </div>
        </div>
    </header>
</template>
