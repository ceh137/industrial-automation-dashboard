import {ref, watch} from "vue";
import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', () => {
    const token = ref<string | null>(null)

    watch(token, (val) => {
        if (token.value == val) {
            return
        }

        if (val == null) {
            localStorage.removeItem('token')
            return;
        }

        localStorage.setItem('token', val)
    })

    return {
        token,
    }
})