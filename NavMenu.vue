<template>
  <nav class="menu-nav">
    <router-link to="/dashboard" :class="{ activo: $route.name === 'dashboard' }">
      Panel principal
    </router-link>
    <router-link to="/asignaturas" :class="{ activo: $route.name === 'asignaturas' }">
      Mis asignaturas
    </router-link>
    <router-link to="/registro" :class="{ activo: $route.name === 'registro' }">
      Registro de asistencia
    </router-link>
    <router-link to="/historial" :class="{ activo: $route.name === 'historial' }">
      Historial de asistencia
    </router-link>
    <router-link to="/reporte" :class="{ activo: $route.name === 'reporte' }">
      Reporte de asistencia
    </router-link>
    <router-link to="/perfil" :class="{ activo: $route.name === 'perfil' }">
      Mi perfil
    </router-link>
  </nav>
</template>

<script setup>
import { useRoute } from 'vue-router'
const $route = useRoute()
</script>

<style scoped>
.menu-nav {
  margin: 0;
  padding: 0 0 0 16px;
  background: #1a8d1f;
  display: flex;
  flex-wrap: wrap;
}

.menu-nav a {
  color: #606c38;
  background: #d8e7a3;
  text-decoration: none;
  margin: 7px 7px 7px 0;
  padding: 5px 15px;
  border-radius: 4px;
  font-weight: 600;
}

.menu-nav a.activo, .menu-nav a:hover {
  background: #b7d32c;
  color: #fff;
}
</style>