<template>
  <header class="dashboard-header">
    <div class="logo-nombre">
      <img :src="logoVertical" alt="ULEAM" class="logo-header" />
      <span class="nombre-docente">
        {{ usuario ? `BIENVENIDO/A ${usuario.nombre}` : 'BIENVENIDO/A' }}
      </span>
    </div>
    <button @click="cerrarSesion" class="cerrar-sesion">
      Cerrar sesión
    </button>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const usuario = computed(() => authStore.usuario)
const logoVertical = '/LOGO-ULEAM-VERTICALL.png'

const cerrarSesion = () => {
  authStore.logout()
  router.push('/')
}
</script>

<style scoped>
.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f5ffd1;
  padding: 5px 15px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.07);
}

.logo-nombre {
  display: flex;
  align-items: center;
}

.logo-header {
  width: 100px;
  margin-right: 18px;
}

.nombre-docente {
  font-size: 28px;
  font-weight: 700;
  color: #b71c1c;
  letter-spacing: 1px;
  text-align: center;
  text-shadow: 1px 1px 3px #f8bbbb;
  margin-top: 6px;
}

.cerrar-sesion {
  color: #757575;
  text-decoration: none;
  font-size: 16px;
  background: #ffeaea;
  border: 1px solid #e2252b;
  border-radius: 6px;
  padding: 7px 20px;
  transition: background 0.2s, color 0.2s;
  margin-left: 24px;
  cursor: pointer;
  border: none;
}

.cerrar-sesion:hover {
  background: #e2252b;
  color: #fff;
}
</style>