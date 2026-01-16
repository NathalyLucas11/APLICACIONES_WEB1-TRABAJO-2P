<template>
  <div class="registro-container">
    <LayoutHeader />
    <NavMenu />
    
    <main class="main-content">
      <h2>Registro de asistencia</h2>
      <div v-if="asignaturaActual">
        <p class="asignatura-info">Asignatura: <strong>{{ asignaturaActual.nombre }}</strong> - Paralelo: {{ asignaturaActual.paralelo }}</p>
      </div>
      
      <table class="tabla-asistencia">
        <thead>
          <tr>
            <th>#</th>
            <th>Apellido / Nombre (s)</th>
            <th>Matrícula</th>
            <th>F</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(estudiante, index) in estudiantes" :key="estudiante.id">
            <td>{{ index + 1 }}</td>
            <td>{{ estudiante.nombre }}</td>
            <td>{{ estudiante.matricula }}</td>
            <td>
              <input 
                type="checkbox" 
                v-model="estudiante.falta" 
                class="chk-falta"
                @change="actualizarFaltantes"
              >
            </td>
          </tr>
        </tbody>
      </table>
      
      <div class="resumen-asistencia">
        <p>Total estudiantes: {{ estudiantes.length }}</p>
        <p>Faltantes: {{ faltantesCount }}</p>
        <button @click="guardarAsistencia" class="guardar-btn" :disabled="guardando">
          {{ guardando ? 'Guardando...' : 'Guardar Asistencia' }}
        </button>
        <button @click="exportarJSON" class="exportar-btn">Exportar JSON</button>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import LayoutHeader from '@/components/LayoutHeader.vue'
import NavMenu from '@/components/NavMenu.vue'
import { useAsistenciasStore } from '@/stores/asistencias'

const router = useRouter()
const asistenciasStore = useAsistenciasStore()
const estudiantes = ref([])
const asignaturaActual = ref(null)
const guardando = ref(false)

// Datos de estudiantes de ejemplo
const estudiantesData = [
  { id: 1, nombre: "Andrade López Valeria Sofia", matricula: "MAT2025001", falta: false },
  { id: 2, nombre: "Bermudez Ruiz Juan Carlos", matricula: "MAT2025002", falta: false },
  { id: 3, nombre: "Benítez Cedeño Kevin Alejandro", matricula: "MAT2025003", falta: false },
  { id: 4, nombre: "Cabrera Torres María Belén", matricula: "MAT2025004", falta: false },
  { id: 5, nombre: "Carreño Intriago Milena Carolina", matricula: "MAT2025005", falta: false },
  { id: 6, nombre: "Castillo Gómez Luis Eduardo", matricula: "MAT2025006", falta: false },
  { id: 7, nombre: "Cedeño Vera Ana Lucía", matricula: "MAT2025007", falta: false },
  { id: 8, nombre: "Delgado Macías Mateo Sebastián", matricula: "MAT2025008", falta: false },
  { id: 9, nombre: "Espinoza Loor Sofía Daniela", matricula: "MAT2025009", falta: false },
  { id: 10, nombre: "Flores Zambrano Diego Fernando", matricula: "MAT2025010", falta: false }
]

const faltantesCount = computed(() => {
  return estudiantes.value.filter(e => e.falta).length
})

const actualizarFaltantes = () => {
  console.log('Faltantes actualizados:', faltantesCount.value)
}

const guardarAsistencia = async () => {
  guardando.value = true
  
  const faltantes = estudiantes.value
    .filter(e => e.falta)
    .map(e => ({
      matricula: e.matricula,
      nombre: e.nombre,
      fecha: new Date().toISOString().split('T')[0]
    }))
  
  const registro = {
    fecha: new Date().toISOString(),
    asignatura: asignaturaActual.value?.nombre || 'Asignatura no especificada',
    total_estudiantes: estudiantes.value.length,
    faltantes: faltantes.length,
    detalle_faltantes: faltantes
  }
  
  try {
    // Guardar en el store
    asistenciasStore.registrarAsistencia(registro)
    
    // También guardar en localStorage
    let historial = JSON.parse(localStorage.getItem('historial_asistencias') || '[]')
    historial.push(registro)
    localStorage.setItem('historial_asistencias', JSON.stringify(historial))
    
    alert(`✅ Asistencia guardada\nTotal estudiantes: ${estudiantes.value.length}\nFaltantes: ${faltantes.length}`)
    
    // Limpiar selecciones
    estudiantes.value.forEach(e => e.falta = false)
  } catch (error) {
    alert('Error al guardar la asistencia')
  } finally {
    guardando.value = false
  }
}

const exportarJSON = () => {
  const datos = {
    fecha: new Date().toISOString(),
    asignatura: asignaturaActual.value?.nombre,
    estudiantes: estudiantes.value.map(e => ({
      nombre: e.nombre,
      matricula: e.matricula,
      falta: e.falta
    }))
  }
  
  const jsonString = JSON.stringify(datos, null, 2)
  const blob = new Blob([jsonString], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `asistencia_${new Date().toISOString().split('T')[0]}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

onMounted(() => {
  estudiantes.value = estudiantesData
  
  // Cargar asignatura actual desde localStorage
  const asignaturaGuardada = localStorage.getItem('asignatura_actual')
  if (asignaturaGuardada) {
    asignaturaActual.value = JSON.parse(asignaturaGuardada)
  }
})
</script>

<style scoped>
.registro-container {
  min-height: 100vh;
  background: linear-gradient(rgba(255,255,255,0.7), rgba(255,255,255,0.7)), 
              url('/fondo_uleam.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.main-content {
  max-width: 850px;
  margin: 32px auto 0 auto;
  background: #fff;
  border-radius: 7px;
  padding: 32px 30px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.07);
}

h2 {
  margin-top: 0;
  margin-bottom: 26px;
  font-size: 24px;
  letter-spacing: 1px;
  color: #114b82;
}

.asignatura-info {
  background: #f0f8ff;
  padding: 10px;
  border-radius: 5px;
  margin-bottom: 20px;
  border-left: 4px solid #1a8d1f;
}

.tabla-asistencia {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 25px;
  background: #fbfbfb;
}

.tabla-asistencia th, .tabla-asistencia td {
  padding: 10px 7px;
  text-align: left;
  border-bottom: 1px solid #e0e0e0;
  font-size: 16px;
}

.tabla-asistencia th {
  background: #f0f2e7;
  color: #627059;
  font-size: 16px;
  font-weight: 700;
}

.tabla-asistencia tr:hover {
  background: #f8fce7;
}

.chk-falta {
  width: 23px;
  height: 23px;
  accent-color: #e2252b;
  cursor: pointer;
}

.resumen-asistencia {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 5px;
  margin-top: 20px;
}

.resumen-asistencia p {
  margin: 5px 0;
  font-size: 16px;
}

.guardar-btn {
  background: #a0c92e;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 13px 24px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  margin-top: 15px;
  margin-right: 10px;
  transition: background 0.18s;
}

.guardar-btn:hover:not(:disabled) {
  background: #7f9e22;
}

.guardar-btn:disabled {
  background: #cccccc;
  cursor: not-allowed;
}

.exportar-btn {
  background: #17a2b8;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 13px 24px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  margin-top: 15px;
  transition: background 0.18s;
}

.exportar-btn:hover {
  background: #138496;
}
</style>