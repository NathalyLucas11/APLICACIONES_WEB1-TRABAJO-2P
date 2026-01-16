// src/stores/asistencias.js
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAsistenciasStore = defineStore('asistencias', () => {
  const asignaturas = ref([])
  const estudiantes = ref([])
  const historial = ref([])

  const cargarDatosIniciales = async () => {
    estudiantes.value = [
      { id: 1, nombre: "Andrade López Valeria Sofia", matricula: "MAT2025001" },
      { id: 2, nombre: "Bermudez Ruiz Juan Carlos", matricula: "MAT2025002" },
    ]
    
    asignaturas.value = [
      { id: 1, nombre: "Aplicaciones Web 1", paralelo: "A", carrera: "Tecnologías de la Información" },
      { id: 2, nombre: "Sistemas Operativos", paralelo: "C", carrera: "Tecnologías de la Información" },
    ]
  }

  const registrarAsistencia = (datos) => {
    historial.value.push({
      ...datos,
      fecha: new Date().toISOString(),
      id: Date.now()
    })
    
    localStorage.setItem('historial_asistencias', JSON.stringify(historial.value))
  }

  return {
    asignaturas,
    estudiantes,
    historial,
    cargarDatosIniciales,
    registrarAsistencia
  }
})