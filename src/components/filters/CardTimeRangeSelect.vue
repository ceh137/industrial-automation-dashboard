<script setup lang="ts">
import type { DateValue } from '@internationalized/date'
import { Calendar, Clock } from 'lucide-vue-next'
import { DateTime, Duration } from 'luxon'
import { computed, ref } from 'vue'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { RangeCalendar } from '@/components/ui/range-calendar'

type TimePreset = '24h' | '7d' | '30d' | 'custom'

const startDate = defineModel<DateTime>('startDate', { required: true })
const endDate = defineModel<DateTime>('endDate', { required: true })

const selectedPreset = ref<TimePreset>('7d')
const showCustomPicker = ref(false)
const showMobileDropdown = ref(false)
const dateRange = ref<{ start: DateValue, end: DateValue }>()

const customButtonLabel = computed(() => {
    if (selectedPreset.value !== 'custom') {
        return 'Custom'
    }

    const start = startDate.value.toFormat('MMM dd')
    const end = endDate.value.toFormat('MMM dd')
    return `${start} - ${end}`
})

const mobileLabel = computed(() => {
    switch (selectedPreset.value) {
        case '24h':
            return 'Last 24h'
        case '7d':
            return 'Last 7d'
        case '30d':
            return 'Last 30d'
        case 'custom':
            return customButtonLabel.value
        default:
            return 'Last 7d'
    }
})

function selectPreset(preset: TimePreset) {
    selectedPreset.value = preset
    showCustomPicker.value = false

    const now = DateTime.now()

    switch (preset) {
        case '24h':
            startDate.value = now.minus(Duration.fromObject({ hours: 24 }))
            endDate.value = now
            break
        case '7d':
            startDate.value = now.minus(Duration.fromObject({ days: 7 }))
            endDate.value = now
            break
        case '30d':
            startDate.value = now.minus(Duration.fromObject({ days: 30 }))
            endDate.value = now
            break
        case 'custom':
            showCustomPicker.value = true
    }
}

function applyCustomRange() {
    if (dateRange.value?.start && dateRange.value?.end) {
        startDate.value = DateTime.fromObject({
            year: dateRange.value.start.year,
            month: dateRange.value.start.month,
            day: dateRange.value.start.day,
        })
        endDate.value = DateTime.fromObject({
            year: dateRange.value.end.year,
            month: dateRange.value.end.month,
            day: dateRange.value.end.day,
        })
        showCustomPicker.value = false
        selectedPreset.value = 'custom'
    }
}
</script>

<template>
    <div class="sm:hidden">
        <Popover v-model:open="showMobileDropdown">
            <PopoverTrigger as-child>
                <Button variant="outline" size="sm">
                    <Clock class="w-4 h-4 mr-1" />
                    {{ mobileLabel }}
                </Button>
            </PopoverTrigger>
            <PopoverContent class="w-56" align="end">
                <div class="space-y-2">
                    <Button
                        :variant="selectedPreset === '24h' ? 'default' : 'ghost'"
                        size="sm"
                        class="w-full justify-start"
                        @click="selectPreset('24h'); showMobileDropdown = false"
                    >
                        Last 24h
                    </Button>
                    <Button
                        :variant="selectedPreset === '7d' ? 'default' : 'ghost'"
                        size="sm"
                        class="w-full justify-start"
                        @click="selectPreset('7d'); showMobileDropdown = false"
                    >
                        Last 7d
                    </Button>
                    <Button
                        :variant="selectedPreset === '30d' ? 'default' : 'ghost'"
                        size="sm"
                        class="w-full justify-start"
                        @click="selectPreset('30d'); showMobileDropdown = false"
                    >
                        Last 30d
                    </Button>
                </div>
            </PopoverContent>
        </Popover>
    </div>

    <div class="hidden sm:flex flex-wrap items-center gap-2">
        <Button
            :variant="selectedPreset === '24h' ? 'default' : 'outline'"
            size="sm"
            @click="selectPreset('24h')"
        >
            Last 24h
        </Button>
        <Button
            :variant="selectedPreset === '7d' ? 'default' : 'outline'"
            size="sm"
            @click="selectPreset('7d')"
        >
            Last 7d
        </Button>
        <Button
            :variant="selectedPreset === '30d' ? 'default' : 'outline'"
            size="sm"
            @click="selectPreset('30d')"
        >
            Last 30d
        </Button>
        <Popover v-model:open="showCustomPicker">
            <PopoverTrigger as-child>
                <Button
                    :variant="selectedPreset === 'custom' ? 'default' : 'outline'"
                    size="sm"
                    @click="selectPreset('custom')"
                >
                    <Calendar class="w-4 h-4 mr-1" />
                    {{ customButtonLabel }}
                </Button>
            </PopoverTrigger>
            <PopoverContent class="w-auto p-0" align="end">
                <RangeCalendar v-model="dateRange" initial-focus />
                <div class="p-3 border-t flex gap-2">
                    <Button size="sm" class="flex-1" @click="applyCustomRange">
                        Apply
                    </Button>
                    <Button size="sm" variant="outline" class="flex-1" @click="showCustomPicker = false">
                        Cancel
                    </Button>
                </div>
            </PopoverContent>
        </Popover>
    </div>
</template>
