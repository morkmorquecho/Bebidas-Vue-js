<script setup>
    import { RouterLink, useRoute } from 'vue-router';
    import { computed } from 'vue';
    import { UserBebidasStore } from '@/stores/bebidas';

    const route = useRoute()
    const PaginaInicio = computed(() => route.name === 'inicio')

    const store = UserBebidasStore()

    const handleSubmit = () => {
        store.obtenerRecetas()
    }
</script>

<template>
    <header
        class="bg-slate-800"
        :class="{header : PaginaInicio}"
    >
        <div class="mx-auto container px-5 py-16">

            <div class="flex justify-between items-center">
                <div class="">
                    <RouterLink
                        :to='{name: "inicio"}'
                    >
                        <img src="../../public/img/logo.svg" alt="logotipo">
                    </RouterLink>
                </div>

                <nav class="flex gap-4">
                    <RouterLink
                        :to="{name: 'inicio'}"
                        class="text-white uppercase font-bold"
                        active-class="text-orange-500"
                    >
                    Inicio
                    </RouterLink>

                    <RouterLink
                        :to="{name: 'favoritos'}"
                        class="text-white uppercase font-bold"
                        active-class="text-orange-500"
                    >
                    Favoritos
                    </RouterLink>

                    <RouterLink
                        :to="{name: 'ia'}"
                        class="text-white uppercase font-bold"
                        active-class="text-orange-500"
                    >
                    Generar con IA
                    </RouterLink>
                </nav>
            </div>

            <form 
                class="md:w-1/2 2xl:w-1/3 bg-orange-400 my-32 p-10 rounded-lg shadow space-y-6"   
                v-if="PaginaInicio"   
                @submit.prevent="handleSubmit"
            >
                <div class="space-y-4">
                    <label class="block text-white uppercase font-extrabold text-lg">
                        Nombre o ingredientes
                    </label>
                    <input 
                        type="text" 
                        class="p-3 w-full rounded-lg focus:outline-none"
                        placeholder="Nombre o Ingrediente: pipi"  
                        v-model="store.busqueda.nombre"              
                    >
                </div>

                <div class="space-y-4">
                    <label class="block text-white uppercase font-extrabold text-lg">
                        Categoria
                    </label>
                    <select 
                        id="ingredientes"
                        class="p-3 w-full rounded-lg focus:outline-none"
                        placeholder="Nombre o Ingrediente: pipi" 
                        v-model="store.busqueda.categoria"
                    >
                        <option value=""> -- Selecciona -- </option>
                        <option
                            v-for="categoria in store.categorias" 
                            :key="categoria.strCategory"                            
                            :value="categoria.strCategory"                            
                        > {{ categoria.strCategory }}</option>
                    </select>
                </div>

                <input 
                    type="submit" 
                    class="bg-orange-800 hover:bg-orange-900 cursor-pointer text-white font-extrabold w-full p-2
                    rounded-lg uppercase"
                    Value="Buscar receta"
                >
            </form>
        </div>
    </header>
</template>


<style lang="scss" scoped>
    .header {
        background-image: url(../../public/img/bg.jpg);
        background-size: cover;
        background-position: center;
    }
</style>