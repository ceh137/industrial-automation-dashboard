<script setup lang="ts">
import {Button} from "@/components/ui/button";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover";
import {RangeCalendar} from "@/components/ui/range-calendar";
import {ref, computed} from "vue";
import {DateTime, Duration} from "luxon";
import {type DateValue} from "@internationalized/date";
import {Calendar} from 'lucide-vue-next';

type TimePreset = '24h' | '7d' | '30d' | 'custom';

const startDate = defineModel<DateTime>('startDate', { required: true });
const endDate = defineModel<DateTime>('endDate', { required: true });

const selectedPreset = ref<TimePreset>('7d');
const showCustomPicker = ref(false);
const dateRange = ref<{ start: DateValue; end: DateValue }>();

const customButtonLabel = computed(() => {
  if (selectedPreset.value !== 'custom') {
    return 'Custom';
  }

  const start = startDate.value.toFormat('MMM dd');
  const end = endDate.value.toFormat('MMM dd');
  return `${start} - ${end}`;
});

function selectPreset(preset: TimePreset) {
  selectedPreset.value = preset;
  showCustomPicker.value = false;

  const now = DateTime.now();

  switch (preset) {
    case '24h':
      startDate.value = now.minus(Duration.fromObject({hours: 24}));
      endDate.value = now;
      break;
    case '7d':
      startDate.value = now.minus(Duration.fromObject({days: 7}));
      endDate.value = now;
      break;
    case '30d':
      startDate.value = now.minus(Duration.fromObject({days: 30}));
      endDate.value = now;
      break;
    case 'custom':
      showCustomPicker.value = true;
      return;
  }
}

function applyCustomRange() {
  if (dateRange.value?.start && dateRange.value?.end) {
    startDate.value = DateTime.fromObject({
      year: dateRange.value.start.year,
      month: dateRange.value.start.month,
      day: dateRange.value.start.day,
    });
    endDate.value = DateTime.fromObject({
      year: dateRange.value.end.year,
      month: dateRange.value.end.month,
      day: dateRange.value.end.day,
    });
    showCustomPicker.value = false;
    selectedPreset.value = 'custom';
  }
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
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
          <Button size="sm" @click="applyCustomRange" class="flex-1">
            Apply
          </Button>
          <Button size="sm" variant="outline" @click="showCustomPicker = false" class="flex-1">
            Cancel
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  </div>
</template>