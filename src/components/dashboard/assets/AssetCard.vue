<script setup lang="ts">
import type { ApiError } from '@/api'
import type { Asset, AssetUpdate } from '@/models'
import { Edit } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { updateAsset } from '@/api'
import AssetForm from '@/components/dashboard/assets/AssetForm.vue'
import { Button } from '@/components/ui/button'
import { AssetType } from '@/models'
import { getAssetStyle } from '@/styles/asset'

const props = defineProps<{
    asset: Asset
}>()

const emit = defineEmits<{
    updated: [asset: Asset]
}>()

const isEditing = ref(false)
const isSubmitting = ref(false)
const submissionError = ref<ApiError>()
const isSubmissionError = ref(false)

function cancelEdit() {
    isEditing.value = false
    isSubmitting.value = false
    isSubmissionError.value = false
    submissionError.value = undefined
}

function startEdit() {
    isEditing.value = true
}

// Format asset type for display
const assetTypeLabel = computed(() => {
    return props.asset.type
        .split('_')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
})

// Format capacity with unit
const capacityLabel = computed(() => {
    if (props.asset.capacity === null)
        return null

    const unit = props.asset.type === AssetType.HEAT_STORAGE ? 'MWh' : 'MW'
    return `${props.asset.capacity} ${unit}`
})

// Format efficiency as percentage
const efficiencyLabel = computed(() => {
    if (props.asset.efficiency === null)
        return null
    return `${(props.asset.efficiency * 100).toFixed(1)}%`
})

// Format cost
const costLabel = computed(() => {
    if (props.asset.cost_per_mwh === null)
        return null
    return `€${props.asset.cost_per_mwh.toFixed(2)}/MWh`
})

const hasMetricsLabel = computed(() => {
    return costLabel.value || capacityLabel.value || efficiencyLabel.value
})

const assetStyle = computed(() => getAssetStyle(props.asset.type))

async function onUpdateFormSubmission(data: AssetUpdate) {
    isSubmitting.value = true
    submissionError.value = undefined

    const res = await updateAsset(props.asset.id, data)
    res.match(
        (successData) => {
            emit('updated', successData)
            isSubmitting.value = false
            isEditing.value = false
        },
        (err) => {
            submissionError.value = err
            isSubmissionError.value = true
        },
    )
}
</script>

<template>
    <div
        class="border rounded-lg border-l-4 transition-colors overflow-hidden"
        :class="[assetStyle.borderColor, isEditing ? 'bg-accent/30' : 'hover:bg-accent/50']"
    >
        <div class="p-4">
            <!-- View Mode -->
            <template v-if="!isEditing">
                <!-- Header with name and icon -->
                <div class="flex items-start justify-between mb-1">
                    <div class="flex-1">
                        <h3 class="font-semibold text-base">
                            {{ asset.name }}
                        </h3>
                        <p class="text-sm text-muted-foreground">
                            {{ assetTypeLabel }}
                        </p>
                    </div>
                    <div class="flex items-center gap-2">
                        <Button
                            variant="ghost"
                            size="icon-sm"
                            class="h-6 w-6"
                            @click="startEdit"
                        >
                            <Edit class="w-4 h-4" />
                        </Button>
                        <component :is="assetStyle.icon" class="w-6 h-6" :class="[assetStyle.iconColor]" />
                    </div>
                </div>

                <!-- Metrics Grid -->
                <div v-if="hasMetricsLabel" class="grid grid-cols-3 gap-4 mt-4">
                    <div v-if="capacityLabel" class="space-y-1">
                        <div class="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                            Capacity
                        </div>
                        <div class="text-sm font-semibold">
                            {{ capacityLabel }}
                        </div>
                    </div>

                    <div v-if="efficiencyLabel" class="space-y-1">
                        <div class="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                            Efficiency
                        </div>
                        <div class="text-sm font-semibold">
                            {{ efficiencyLabel }}
                        </div>
                    </div>

                    <div v-if="costLabel" class="space-y-1">
                        <div class="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                            Cost
                        </div>
                        <div class="text-sm font-semibold">
                            {{ costLabel }}
                        </div>
                    </div>
                </div>
            </template>

            <!-- Edit Mode -->
            <AssetForm
                v-else
                :is-submitting="isSubmitting"
                :asset="asset"
                :error="submissionError"
                @cancel="cancelEdit"
                @submit="onUpdateFormSubmission"
            />
        </div>
    </div>
</template>

<style scoped>

</style>
