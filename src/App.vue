<script setup lang="ts">
import { RouterView } from 'vue-router';
import { onMounted } from 'vue';

// Enable dark mode by default for industrial dashboard
onMounted(() => {
  document.documentElement.classList.add('dark');
});
</script>

<template>
  <div class="min-h-screen bg-background text-foreground">
    <RouterView />
  </div>
</template>
