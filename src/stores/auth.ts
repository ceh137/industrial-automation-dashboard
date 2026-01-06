import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

// mock to show how api would work with the store
export const useAuthStore = defineStore('auth', () => {
    const token = ref<string | null>(null)

    watch(token, (val) => {
        if (token.value === val) {
            return
        }

        if (val == null) {
            localStorage.removeItem('token')
            return
        }

        localStorage.setItem('token', val)
    })

    return {
        token,
    }
})
