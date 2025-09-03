import { ref, computed } from "vue";
import { defineStore } from "pinia";
import { useFavoritosStore } from "./favoritos";
import { UserBebidasStore } from "./bebidas";

export const useModalStore = defineStore('modal', () => {
    const modal = ref(false)
    const favoritosStore = useFavoritosStore()
    const bebidasStore = UserBebidasStore()

    function handleClickModal(){
        modal.value = !modal.value
    }

    const textoFavorito = computed(() =>{
        return favoritosStore.existeFavorito(bebidasStore.receta.idDrink) ? 'Eliminar de favortitos' : ' Agregar a favoritos'
    })

    return {
        modal,
        textoFavorito,
        handleClickModal,        
    }
})