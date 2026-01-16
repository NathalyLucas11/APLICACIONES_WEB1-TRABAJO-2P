// src/stores/auth.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const usuario = ref(null)
  const isAuthenticated = computed(() => usuario.value !== null)

  const cargarUsuario = () => {
    const sesion = localStorage.getItem('sesion_activa')
    if (sesion) {
      usuario.value = JSON.parse(sesion)
    }
  }

  const login = (userData) => {
    usuario.value = userData
    localStorage.setItem('sesion_activa', JSON.stringify(userData))
  }

  const logout = () => {
    usuario.value = null
    localStorage.removeItem('sesion_activa')
  }

  return {
    usuario,
    isAuthenticated,
    cargarUsuario,
    login,
    logout
  }
})