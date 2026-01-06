<script setup lang="ts">
import { ListFilter } from 'lucide-vue-next'
import { ref } from 'vue'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

const open = ref(false)
</script>

<template>
    <Popover v-model:open="open">
        <PopoverTrigger as-child>
            <Button variant="outline" size="sm">
                <ListFilter class="w-4 h-4 sm:mr-1" />
                <span class="hidden sm:inline">Filters</span>
            </Button>
        </PopoverTrigger>

        <PopoverContent class="w-80 sm:w-96" align="end">
            <div class="space-y-4">
                <div class="font-medium text-sm">
                    Filters
                </div>
                <div class="flex flex-col gap-3">
                    <slot />
                </div>
            </div>
        </PopoverContent>
    </Popover>
</template>

<style scoped>

</style>
