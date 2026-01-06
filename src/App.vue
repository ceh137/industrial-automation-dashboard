<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'

// Enable dark mode by default for industrial dashboard
onMounted(() => {
    document.documentElement.classList.add('dark')
})
</script>

<template>
    <div class="min-h-screen bg-background text-foreground">
        <RouterView />
    </div>
</template>
