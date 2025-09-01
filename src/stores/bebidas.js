import {ref } from 'vue'
import { defineStore } from 'pinia'

export const UseBebidasStore = defineStore('bebidas', () => {
    const categorias = ref([])
    
    return {
        categorias
    }
})