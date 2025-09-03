<script setup>
    import { UserBebidasStore } from '@/stores/bebidas';

    const bebidas = UserBebidasStore()

    defineProps({
        receta: {
            type: Object
        }
    })
</script>

<template>
    <div class="border shadow-lg">
        <div class="overflow-hidden">
            <img 
                class="hover:scale-125 transition-transform hover:rotate-2"
                :src="receta.strDrinkThumb" 
            >
        </div>

        <div class="p-5">
            <h2 class="text-2xl truncate font-extrabold">{{ receta.strDrink }}</h2>

            <button 
                class="bg-orange-400 hover:bg-orange-500 mt-5 w-full p-3 font-bold text-white text-lg rounded-lg"
                @click="bebidas.seleccionarBebida(receta.idDrink)"    
            >
                Ver receta
            </button>
        </div>
    </div>
</template>
