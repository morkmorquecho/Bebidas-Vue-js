<script setup>
  import Header from './componentes/header.vue';
  import {RouterView} from 'vue-router'
</script>

<template>
  <Header/>

  <main class="container mx-auto mt-10">
      <RouterView/>
  </main>
  
</template>

<style scoped></style>
