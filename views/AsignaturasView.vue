<template>
  <div class="asignaturas-container">
    <LayoutHeader />
    <NavMenu />
    
    <main class="asignaturas-main">
      <h2 class="titulo-main">Mis asignaturas</h2>
      <div class="tarjetas-asignaturas">
        <div v-for="asignatura in asignaturas" :key="asignatura.id" class="asignatura-card">
          <img :src="asignatura.imagen" :alt="asignatura.nombre" class="img-asignatura" />
          <button @click="registrarAsistencia(asignatura)" class="btn-asistencia">
            Registrar asistencia
          </button>
          <div class="info-asignatura">
            <h3 class="nombre">{{ asignatura.nombre }}</h3>
            <p>Paralelo: {{ asignatura.paralelo }}</p>
            <p>Carrera: {{ asignatura.carrera }}</p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import LayoutHeader from '@/components/LayoutHeader.vue'
import NavMenu from '@/components/NavMenu.vue'
import { useAsistenciasStore } from '@/stores/asistencias'

const router = useRouter()
const asistenciasStore = useAsistenciasStore()
const asignaturas = ref([])

// Datos de asignaturas
const asignaturasData = [
  { id: 1, nombre: "APLICACIONES WEB 1", paralelo: "A", carrera: "TECNOLOGIAS DE LA INFORMACION", imagen: "/web1.jpg" },
  { id: 2, nombre: "SISTEMAS OPERATIVOS", paralelo: "C", carrera: "TECNOLOGIAS DE LA INFORMACION", imagen: "/sistemas_operativos.png" },
  { id: 3, nombre: "SEGURIDAD INFORMATICA", paralelo: "B", carrera: "TECNOLOGIAS DE LA INFORMACION", imagen: "/seguridad_informatica.jpg" },
  { id: 4, nombre: "FUNDAMENTOS DE PROGRAMACION", paralelo: "A", carrera: "TECNOLOGIAS DE LA INFORMACION", imagen: "/fundamentos_programacion.jpg" },
  { id: 5, nombre: "INGENIERIA DE SOFTWARE 1", paralelo: "B", carrera: "TECNOLOGIAS DE LA INFORMACION", imagen: "/software1.jpg" },
  { id: 6, nombre: "SISTEMAS DIGITALES", paralelo: "D", carrera: "TECNOLOGIAS DE LA INFORMACION", imagen: "/sistemas_digitales.jpg" },
  { id: 7, nombre: "APLICACIONES DISTRIBUIDAS", paralelo: "A", carrera: "SOFTWARE", imagen: "/aplicaciones_distribuidas.jpg" },
  { id: 8, nombre: "FUNDAMENTOS MATEMATICOS", paralelo: "B", carrera: "SOFTWARE", imagen: "/fundamentos_matematicos.jpg" },
  { id: 9, nombre: "LOGICA Y ESTRUCTURA DISCRETA", paralelo: "B", carrera: "SOFTWARE", imagen: "/logica_estructura_discreta.png" },
  { id: 10, nombre: "REDES DE COMPUTADORES Y COMUNICACIONES", paralelo: "C", carrera: "TECNOLOGIAS DE LA INFORMACION", imagen: "/redes_computadoras.jpg" }
]

const registrarAsistencia = (asignatura) => {
  // Guardar asignatura seleccionada para el registro
  localStorage.setItem('asignatura_actual', JSON.stringify(asignatura))
  router.push('/registro')
}

onMounted(() => {
  asignaturas.value = asignaturasData
})
</script>

<style scoped>
.asignaturas-container {
  min-height: 100vh;
  background: linear-gradient(rgba(255,255,255,0.7), rgba(255,255,255,0.7)), 
              url('/fondo_uleam.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.asignaturas-main {
  flex: 1;
  padding: 32px 34px;
}

.titulo-main {
  font-size: 23px;
  margin-bottom: 28px;
  color: #333;
}

.tarjetas-asignaturas {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.asignatura-card {
  background: #fff;
  border-radius: 7px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  width: 270px;
  overflow: hidden;
  position: relative;
  margin-bottom: 22px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

.img-asignatura {
  width: 100%;
  height: 140px;
  object-fit: cover;
}

.btn-asistencia {
  background: #e2252b;
  color: #fff;
  border: none;
  width: 100%;
  padding: 8px 0;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s;
  position: absolute;
  top: 110px;
  left: 0;
}

.btn-asistencia:hover {
  background: #b6181c;
}

.info-asignatura {
  padding: 24px 18px 14px 18px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.nombre {
  margin: 0 0 7px 0;
  font-size: 17px;
  color: #243b74;
}
</style>