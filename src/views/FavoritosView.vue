<script setup>
    import { useFavoritosStore } from '@/stores/favoritos';
    import Recetas from '@/componentes/Recetas.vue';

    const favoritosStore = useFavoritosStore()


</script>

<template>
    <h1 class="text-6xl font-extrabold"> Favoritos </h1>
    
    <p v-if="favoritosStore.noFavoritos" class="my-10 text-center text-2xl">No hay favoritos</p>
   
    <div v-else class="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 mt-10 gap-10">
        <Recetas
            v-for="receta in favoritosStore.favoritos"
            :receta="receta"
            :key="receta.idDrink"
        />

    </div>
</template>


<style lang="scss" scoped>

</style>