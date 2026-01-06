<script setup lang="ts">
import type { ApiError } from '@/api'
import { OctagonAlert } from 'lucide-vue-next'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

defineProps<{
    error?: ApiError
}>()
</script>

<template>
    <div>
        <Alert variant="destructive" class="w-full">
            <OctagonAlert />
            <div>
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{{ error?.message }}</AlertDescription>
            </div>
        </Alert>
    </div>
</template>

<style scoped>

</style>
