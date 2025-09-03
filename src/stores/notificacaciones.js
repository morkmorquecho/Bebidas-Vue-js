import { defineStore } from "pinia";
import { ref } from "vue";

export const useNotificacionStore = defineStore('notificaciones', () => {

    const text = ref("")
    const modal = ref(false)
    const error = ref(false)

    function resetNotificacion() {
        text.value = ''
        error.value = false
        modal.value = false
    }

    return {
        text,
        modal,
        error,
        resetNotificacion,
    }
})