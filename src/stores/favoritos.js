import { defineStore } from "pinia";
import { ref, onMounted, watch, computed } from "vue";
import { UserBebidasStore } from "./bebidas";
import { useModalStore } from "./modal";
import { useNotificacionStore } from "./notificacaciones";

export const useFavoritosStore = defineStore('favoritos', () => {
    const bebidasStore = UserBebidasStore()
    const modalStore = useModalStore()
    const notificacionesStore = useNotificacionStore()

    const favoritos = ref([])

    const handleClickFavorito = () => {
        if(existeFavorito(bebidasStore.receta.idDrink)){
            eliminarFavoritos()
        }else {
            agregarFavoritos()
        }
        modalStore.modal = false
    }

    const agregarFavoritos = () => {
        favoritos.value.push(bebidasStore.receta)
        notificacionesStore.text = "Se agrego a favorito"
        notificacionesStore.modal = true

        setTimeout(() => {
            notificacionesStore.resetNotificacion()
        }, 3000)
    }

    const eliminarFavoritos = () => {
        favoritos.value = favoritos.value.filter(favorito => favorito.idDrink !== bebidasStore.receta.idDrink) 
        notificacionesStore.text = "Se elimino de favorito"
        notificacionesStore.modal = true

        setTimeout(() => {
            notificacionesStore.resetNotificacion()
        }, 3000)
    }

    onMounted(() => {
        favoritos.value = JSON.parse(localStorage.getItem('favoritos')) ?? []
    })

    watch(favoritos, () => {
        sincronizarLocalStorage()
    }, {
        deep: true
    })

    const sincronizarLocalStorage = () => {
        localStorage.setItem('favoritos', JSON.stringify(favoritos.value))
    }

    const existeFavorito = (id) => {
        const favoritosLocalStorage = JSON.parse(localStorage.getItem('favoritos')) ?? []
        return favoritosLocalStorage.some(favorito => favorito.idDrink === id )
    }

    const noFavoritos = computed(() => favoritos.value.length === 0 )

    return {
        favoritos,
        handleClickFavorito,
        existeFavorito, 
        noFavoritos,
    }
}) 