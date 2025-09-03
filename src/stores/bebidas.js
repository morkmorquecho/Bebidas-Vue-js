import {onMounted, ref, reactive, computed } from 'vue'
import { defineStore } from 'pinia'
import apiService from '@/service/apiService'
import { useModalStore } from './modal'

export const UserBebidasStore = defineStore('bebidas', () => {

    const categorias = ref([])
    const recetas = ref([])
    const receta = ref({})
    const busqueda = reactive({
        nombre: '',
        categoria: ''
    })

    const modal = useModalStore()
    
    onMounted( async() => {
        const {data: {drinks}} = await apiService.obtenerCategorias()        
        categorias.value = drinks
        // console.log(drinks)
    })

    async function obtenerRecetas() {
        const {data: {drinks}} = await apiService.buscarRecetas(busqueda)
        recetas.value = drinks

        console.log(drinks)
    }

    async function seleccionarBebida(id) {
        const {data: {drinks}} = await apiService.buscarReceta(id)
        console.log(drinks)
        receta.value = drinks[0]
        modal.handleClickModal()
    }

    const noRecetas = computed(() => recetas.value.length === 0)



    return {
        categorias,
        busqueda,
        recetas,
        receta,
        noRecetas,
        obtenerRecetas,
        seleccionarBebida,
    }
})