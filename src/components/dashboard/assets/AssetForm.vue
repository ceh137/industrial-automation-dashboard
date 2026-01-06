<script setup lang="ts">
import type { ApiError } from '@/api'
import type { Asset } from '@/models'
import { toTypedSchema } from '@vee-validate/zod'
import { Check, X } from 'lucide-vue-next'
import { useForm, Field as VeeField } from 'vee-validate'
import { computed, onMounted, watch } from 'vue'
import * as z from 'zod'
import { ApiErrorType } from '@/api'
import ApiErrorAlert from '@/components/errors/ApiErrorAlert.vue'
import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input-group'
import { AssetType } from '@/models'

const props = defineProps<{
    asset?: Asset
    isSubmitting: boolean
    error?: ApiError
}>()

const emit = defineEmits<{
    cancel: []
    submit: [z.infer<typeof zodSchema>]
}>()

const zodSchema = (
    z.object({
        name: z.string().min(1, 'Name is required'),
        capacity: z.coerce.number().positive('Capacity must be positive').nullable(),
        efficiency: z.coerce.number().min(0).max(100, 'Efficiency percentage must be between 0 and 100').nullable(),
        cost_per_mwh: z.coerce.number().positive('Cost must be positive').nullable(),
    })
)

const validationSchema = toTypedSchema(zodSchema)

const { handleSubmit, resetForm, setErrors, meta } = useForm({
    validationSchema,
})

const onSubmit = handleSubmit((data) => {
    // convert percentages
    if (data.efficiency) {
        data.efficiency = data.efficiency / 100
    }
    emit('submit', data)
})

function onCancel() {
    resetForm()
    emit('cancel')
}

onMounted(() => {
    resetForm({
        values: {
            name: props.asset?.name,
            capacity: props.asset?.capacity,
            efficiency: props.asset?.efficiency ? props.asset?.efficiency * 100 : null,
            cost_per_mwh: props.asset?.cost_per_mwh,
        },
    })
})

watch(() => props.error, (error) => {
    if (error?.type === ApiErrorType.VALIDATION_ERROR && error.validationErrors?.detail) {
        const fieldErrors: Record<string, string> = {}

        error.validationErrors.detail.forEach((validationError) => {
            const fieldName = validationError.loc[validationError.loc.length - 1]
            if (typeof fieldName === 'string') {
                fieldErrors[fieldName] = validationError.msg
            }
        })

        setErrors(fieldErrors)
    }
}, { immediate: true })

// better - define assets config or models (via Classes)
const showCapacity = computed(() => {
    return props.asset?.type === AssetType.ELECTRIC_BOILER || props.asset?.type === AssetType.GAS_BOILER || props.asset?.type === AssetType.OIL_BOILER || props.asset?.type === AssetType.HEAT_STORAGE
})

const showEfficiency = computed(() => {
    return props.asset?.type === AssetType.ELECTRIC_BOILER || props.asset?.type === AssetType.GAS_BOILER || props.asset?.type === AssetType.OIL_BOILER
})

const showCost = computed(() => {
    return props.asset?.type === AssetType.GAS_BOILER || props.asset?.type === AssetType.OIL_BOILER
})

const capacityInputSuffix = computed(() => {
    if (props.asset?.type === AssetType.ELECTRIC_BOILER || props.asset?.type === AssetType.GAS_BOILER || props.asset?.type === AssetType.OIL_BOILER) {
        return 'MW'
    }
    if (props.asset?.type === AssetType.HEAT_STORAGE) {
        return 'MWh'
    }

    return ''
})
</script>

<template>
    <form @submit="onSubmit">
        <div class="w-full flex flex-col gap-4">
            <VeeField v-slot="{ field, errors }" name="name">
                <Field :data-invalid="!!errors.length">
                    <FieldLabel :for="`asset${asset?.id}name`">
                        Asset name
                    </FieldLabel>
                    <Input
                        v-bind="field"
                        :id="`asset${asset?.id}name`"
                        placeholder="Gas boiler #1"
                        :aria-invalid="!!errors.length"
                    />
                    <FieldError v-if="errors.length" :errors="errors" />
                </Field>
            </VeeField>

            <VeeField v-if="showCapacity" v-slot="{ field, errors }" name="capacity">
                <Field :data-invalid="!!errors.length">
                    <FieldLabel :for="`asset${asset?.id}capacity`">
                        Capacity
                    </FieldLabel>
                    <InputGroup>
                        <InputGroupInput
                            v-bind="field"
                            :id="`asset${asset?.id}capacity`"
                            placeholder="121"

                            :aria-invalid="!!errors.length"
                        />
                        <InputGroupAddon align="inline-end">
                            <InputGroupText>{{ capacityInputSuffix }}</InputGroupText>
                        </InputGroupAddon>
                    </InputGroup>
                    <FieldDescription>
                        Production capacity (MW) or storage capacity (MWh)
                    </FieldDescription>
                    <FieldError v-if="errors.length" :errors="errors" />
                </Field>
            </VeeField>

            <div class="grid grid-cols-2 gap-4">
                <VeeField v-if="showEfficiency" v-slot="{ field, errors }" name="efficiency">
                    <Field :data-invalid="!!errors.length">
                        <FieldLabel :for="`asset${asset?.id}efficiency`">
                            Efficiency
                        </FieldLabel>
                        <InputGroup>
                            <InputGroupInput
                                v-bind="field"
                                :id="`asset${asset?.id}efficiency`"
                                placeholder="92"
                                :aria-invalid="!!errors.length"
                                type="number"
                            />
                            <InputGroupAddon align="inline-end">
                                <InputGroupText>%</InputGroupText>
                            </InputGroupAddon>
                        </InputGroup>
                        <FieldError v-if="errors.length" :errors="errors" />
                    </Field>
                </VeeField>

                <VeeField v-if="showCost" v-slot="{ field, errors }" name="cost_per_mwh">
                    <Field :data-invalid="!!errors.length">
                        <FieldLabel :for="`asset${asset?.id}cost_per_mwh`">
                            Cost
                        </FieldLabel>
                        <InputGroup>
                            <InputGroupInput placeholder="0.00" type="number" v-bind="field" />
                            <InputGroupAddon align="inline-end">
                                <InputGroupText>EUR/{{ capacityInputSuffix }}</InputGroupText>
                            </InputGroupAddon>
                        </InputGroup>
                        <FieldError v-if="errors.length" :errors="errors" />
                    </Field>
                </VeeField>
            </div>

            <div v-if="error && error.type !== ApiErrorType.VALIDATION_ERROR">
                <ApiErrorAlert :error="error" class="w-full max-w-none" />
            </div>

            <div class="flex justify-end gap-2 pt-2">
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    @click="onCancel"
                >
                    <X class="w-4 h-4 mr-1" />
                    Cancel
                </Button>
                <Button
                    type="submit"
                    size="sm"
                    :disabled="!meta.dirty || isSubmitting"
                >
                    <Check class="w-4 h-4 mr-1" />
                    Save
                </Button>
            </div>
        </div>
    </form>
</template>

<style scoped>

</style>
