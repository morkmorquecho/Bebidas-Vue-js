<script setup>
  import Header from './componentes/header.vue';
  import {RouterView} from 'vue-router'
  import Modals from './componentes/Modals.vue';
  import Notificacion from './componentes/Notificacion.vue';
</script>

<template>
  <Header/>

  <main class="container mx-auto mt-10">
      <RouterView/>
  </main>
  
  <Modals/>

  <Notificacion/>
</template>

<style scoped></style>
