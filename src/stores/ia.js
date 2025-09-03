import IAService from "@/service/IAService";
import { defineStore } from "pinia";
import { ref } from "vue";
import { Result } from "postcss";
export const useIAStore = defineStore('ia', () => {

    const mensaje = ref("")
    const respuesta = ref("")
    const cargando = ref(false)

    async function generarReceta()  {
        respuesta.value = ''
        cargando.value = true
        const res = await IAService.generarRecetaApi(mensaje.value)

        for await(const texto of res){
            respuesta.value += texto
        }
        cargando.value = false
    }

    return {
        mensaje, 
        respuesta,
        cargando,
        generarReceta,
    }
})