import {ResultAsync} from "neverthrow";
import type {ApiError} from "@/api";
import {ref, onMounted} from "vue";

type Options = {
    immediate?: boolean;
}

export function useApiRequest<T>(apiCall: () => ResultAsync<T, ApiError>, options?: Options) {
    const isLoading = ref(true);
    const isError = ref(false);
    const error = ref<ApiError>();
    const data = ref<T>();

    const execute = async () => {
        isLoading.value = true;
        isError.value = false;
        error.value = undefined;

        await new Promise(resolve => setTimeout(resolve, 500));

        const result = await apiCall();

        result.match(
            (successData) => {
                data.value = successData;
                isLoading.value = false;
            },
            (err) => {
                error.value = err;
                isError.value = true;
                isLoading.value = false;
            }
        );
    };

    if (options?.immediate !== false) {
        // on mounted by default
        onMounted(() => {
            execute();
        });
    }

    return {
        isLoading,
        isError,
        error,
        data,
        refetch: execute, // Allow manual refetch
    };
}
