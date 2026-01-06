<script setup lang="ts">
import {TagsInput, TagsInputInput, TagsInputItem, TagsInputItemDelete, TagsInputItemText} from "@/components/ui/tags-input";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover";
import {Button} from "@/components/ui/button";
import {computed, ref} from "vue";
import type {Asset} from "@/models";
import {ListFilter} from "lucide-vue-next";

interface Props {
  assets: Asset[];
}

const props = defineProps<Props>();
const selectedAssetIds = defineModel<string[]>({ required: true });

const showAssetSelector = ref(false);

const selectedAssetNames = computed(() =>
  props.assets
    .filter(asset => selectedAssetIds.value.includes(asset.id))
    .map(asset => asset.name)
);

function toggleAsset(assetId: string) {
  const index = selectedAssetIds.value.indexOf(assetId);
  if (index > -1) {
    selectedAssetIds.value.splice(index, 1);
  } else {
    selectedAssetIds.value.push(assetId);
  }
}

function removeAssetByName(assetName: string) {
  const asset = props.assets.find(a => a.name === assetName);
  if (asset) {
    toggleAsset(asset.id);
  }
}
</script>

<template>
  <Popover v-model:open="showAssetSelector">
    <PopoverTrigger as-child>
      <Button variant="outline" size="sm">
        <ListFilter class="w-4 h-4 mr-1" />
        Assets ({{ selectedAssetIds.length }}/{{ assets.length }})
      </Button>
    </PopoverTrigger>

    <PopoverContent class="w-96" align="end">
      <div class="space-y-3">
        <div class="font-medium text-sm">Filter Assets</div>

        <!-- Selected assets as tags -->
        <TagsInput
          :model-value="selectedAssetNames"
          class="px-3 py-2"
          disabled
        >
          <div class="flex gap-2 flex-wrap items-center">
            <TagsInputItem
              v-for="name in selectedAssetNames"
              :key="name"
              :value="name"
            >
              <TagsInputItemText />
              <TagsInputItemDelete @click="removeAssetByName(name)" />
            </TagsInputItem>
          </div>
        </TagsInput>

        <!-- Asset checkboxes -->
        <div class="space-y-2 max-h-64 overflow-y-auto">
          <label
            v-for="asset in assets"
            :key="asset.id"
            class="flex items-center space-x-2 cursor-pointer hover:bg-accent p-2 rounded"
          >
            <input
              type="checkbox"
              :checked="selectedAssetIds.includes(asset.id)"
              @change="toggleAsset(asset.id)"
              class="rounded"
            />
            <span class="text-sm">{{ asset.name }}</span>
          </label>
        </div>
      </div>
    </PopoverContent>
  </Popover>
</template>