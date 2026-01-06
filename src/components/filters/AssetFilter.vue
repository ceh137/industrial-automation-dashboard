<script setup lang="ts">
import type { Asset } from '@/models'
import { CheckIcon, ChevronDown } from 'lucide-vue-next'
import { ListboxContent, ListboxFilter, ListboxItem, ListboxItemIndicator, ListboxRoot, useFilter } from 'reka-ui'
import { computed, ref, watch } from 'vue'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import {
    TagsInput,
    TagsInputInput,
    TagsInputItem,
    TagsInputItemDelete,
    TagsInputItemText,
} from '@/components/ui/tags-input'

const props = defineProps<{
    assets: Asset[]
}>()

const selectedAssetNames = defineModel<string[]>({ required: true })

const searchTerm = ref('')
const openAssetSelector = ref(false)

const { contains } = useFilter({ sensitivity: 'base' })

const filteredAssetsList = computed(() =>
    searchTerm.value === ''
        ? props.assets
        : props.assets.filter(asset => contains(asset.name, searchTerm.value)),
)

function handleSelect() {
    searchTerm.value = ''
}

watch(searchTerm, (f) => {
    if (f) {
        openAssetSelector.value = true
    }
})
</script>

<template>
    <div class="space-y-2">
        <!-- eslint-disable-next-line vue-a11y/label-has-for -->
        <Label class="text-sm font-medium" for="asset-selector">Assets</Label>
        <Popover v-model:open="openAssetSelector">
            <ListboxRoot v-model="selectedAssetNames" highlight-on-hover multiple>
                <PopoverAnchor class="inline-flex w-full">
                    <TagsInput id="asset-selector" v-slot="{ modelValue: tags }" v-model="selectedAssetNames" class="w-full">
                        <TagsInputItem v-for="item in tags" :key="item.toString()" :value="item.toString()">
                            <TagsInputItemText />
                            <TagsInputItemDelete />
                        </TagsInputItem>

                        <ListboxFilter v-model="searchTerm" as-child>
                            <TagsInputInput placeholder="Filter assets..." @keydown.enter.prevent @keydown.down="openAssetSelector = true" />
                        </ListboxFilter>

                        <PopoverTrigger as-child>
                            <Button size="icon-sm" variant="ghost" class="order-last self-start ml-auto">
                                <ChevronDown class="size-3.5" />
                            </Button>
                        </PopoverTrigger>
                    </TagsInput>
                </PopoverAnchor>

                <PopoverContent class="p-1 w-[300px]" @open-auto-focus.prevent>
                    <ListboxContent class="max-h-[200px] scroll-py-1 overflow-x-hidden overflow-y-auto empty:after:content-['No_options'] empty:p-1 empty:after:block" tabindex="0">
                        <ListboxItem
                            v-for="asset in filteredAssetsList"
                            :key="asset.id"
                            class="data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                            :value="asset.name"
                            @select="handleSelect"
                        >
                            <span>{{ asset.name }}</span>
                            <ListboxItemIndicator class="ml-auto inline-flex items-center justify-center">
                                <CheckIcon class="size-4" />
                            </ListboxItemIndicator>
                        </ListboxItem>
                    </ListboxContent>
                </PopoverContent>
            </ListboxRoot>
        </Popover>
    </div>
</template>

<style scoped>

</style>
