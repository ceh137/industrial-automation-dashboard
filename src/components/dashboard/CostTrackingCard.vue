<template>
  <div class="space-y-4">
    <!-- Current Cost Rate -->
    <div class="text-center">
      <div class="text-sm text-muted-foreground">Current Spending Rate</div>
      <div class="text-3xl font-bold">€{{ costSummary.totalCostPerHour.toFixed(0)}}/hour</div>
    </div>

    <Separator />

    <!-- Daily Projection -->
    <div class="flex items-center justify-between">
      <span class="text-sm text-muted-foreground">Today's Projection</span>
      <span class="font-medium">€{{ costSummary.dailyProjection.toFixed(0)}}</span>
    </div>

    <div class="flex items-center justify-between">
      <span class="text-sm text-muted-foreground">Budget</span>
      <span class="font-medium">€{{ costSummary.budget.toFixed(0) }}</span>
    </div>

    <!-- Budget Status -->
    <div class="flex items-center justify-between">
      <span class="text-sm text-muted-foreground">Difference</span>
      <Badge :variant="budgetVariant">
        {{ costSummary.budgetDifference >= 0 ? '+' : '' }}€{{
          costSummary.budgetDifference.toFixed(0)
        }}
        ({{ costSummary.budgetPercentage >= 0 ? '+' : ''
        }}{{ costSummary.budgetPercentage.toFixed(1) }}%)
      </Badge>
    </div>

    <Separator />

    <!-- Asset Breakdown -->
    <div class="space-y-2">
      <div class="text-sm font-medium">Cost Breakdown</div>
      <div
        v-for="assetCost in costSummary.assetCosts"
        :key="assetCost.assetId"
        class="flex items-center justify-between text-sm"
      >
        <span class="text-muted-foreground truncate">{{ assetCost.assetName }}</span>
        <span class="font-medium">€{{ assetCost.costPerHour.toFixed(0) }}/h</span>
      </div>
      <div v-if="costSummary.assetCosts.length === 0" class="text-sm text-muted-foreground">
        No production costs
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { CostSummary } from '@/composables/useCostCalculator';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const props = defineProps<{
  costSummary: CostSummary;
}>();

const budgetVariant = computed(() => {
  if (props.costSummary.budgetPercentage > 10) {
    return 'destructive';
  } else if (props.costSummary.budgetPercentage > 0) {
    return 'default';
  } else {
    return 'outline';
  }
});
</script>
