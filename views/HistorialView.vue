<template>
  <div class="historial-container">
    <LayoutHeader />
    <NavMenu />
    
    <main class="main-content">
      <h2>Buscar en el historial de asistencia</h2>
      
      <div class="filtros">
        <div class="filtro-group">
          <label>Asignatura:</label>
          <select v-model="filtros.asignatura" @change="filtrarHistorial">
            <option value="">-- Todas --</option>
            <option v-for="asignatura in asignaturasDisponibles" :key="asignatura.id" :value="asignatura.nombre">
              {{ asignatura.nombre }} ({{ asignatura.paralelo }})
            </option>
          </select>
        </div>
        
        <div class="filtro-group">
          <label>Estudiante:</label>
          <select v-model="filtros.estudiante" @change="filtrarHistorial">
            <option value="">-- Todos --</option>
            <option v-for="estudiante in estudiantesDisponibles" :key="estudiante.id" :value="estudiante.matricula">
              {{ estudiante.nombre }}
            </option>
          </select>
        </div>
        
        <div class="filtro-group">
          <label>Período académico:</label>
          <select v-model="filtros.periodo" @change="filtrarHistorial">
            <option value="">-- Todos --</option>
            <option value="2024-1">2024-1</option>
            <option value="2024-2">2024-2</option>
            <option value="2025-1">2025-1</option>
            <option value="2025-2">2025-2</option>
          </select>
        </div>
        
        <button @click="resetFiltros" class="btn-limpiar">Limpiar filtros</button>
        <button @click="exportarHistorialJSON" class="btn-exportar">Exportar JSON</button>
      </div>
      
      <section class="tabla-historial-seccion">
        <table class="tabla-historial">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Asignatura</th>
              <th>Estudiante</th>
              <th>Matrícula</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="historialFiltrado.length === 0">
              <td colspan="5" class="no-data">No hay registros de asistencia</td>
            </tr>
            <tr v-else v-for="(registro, index) in historialFiltrado" :key="index">
              <td>{{ formatoFecha(registro.fecha) }}</td>
              <td>{{ registro.asignatura }}</td>
              <td>{{ registro.estudiante }}</td>
              <td>{{ registro.matricula }}</td>
              <td :class="registro.estado === 'P' ? 'estado-presente' : 'estado-falta'">
                {{ registro.estado === 'P' ? 'Presente' : 'Falta' }}
              </td>
            </tr>
          </tbody>
        </table>
        
        <div class="paginacion" v-if="historialFiltrado.length > 0">
          <p>Mostrando {{ historialFiltrado.length }} registros</p>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import LayoutHeader from '@/components/LayoutHeader.vue'
import NavMenu from '@/components/NavMenu.vue'

const filtros = ref({
  asignatura: '',
  estudiante: '',
  periodo: ''
})

// Datos de ejemplo para historial
const historialData = ref([
  { fecha: '2025-04-21', asignatura: 'Aplicaciones Web 1', estudiante: 'Andrade López Valeria Sofia', matricula: 'MAT2025001', estado: 'P' },
  { fecha: '2025-04-21', asignatura: 'Aplicaciones Web 1', estudiante: 'Bermudez Ruiz Juan Carlos', matricula: 'MAT2025002', estado: 'F' },
  { fecha: '2025-04-18', asignatura: 'Sistemas Operativos', estudiante: 'Cevallos Ortiz Elena Andrea', matricula: 'MAT2025003', estado: 'P' },
  { fecha: '2025-04-18', asignatura: 'Sistemas Operativos', estudiante: 'Andrade López Valeria Sofia', matricula: 'MAT2025001', estado: 'P' },
  { fecha: '2025-04-15', asignatura: 'Seguridad Informatica', estudiante: 'Bermudez Ruiz Juan Carlos', matricula: 'MAT2025002', estado: 'F' },
  { fecha: '2025-04-15', asignatura: 'Seguridad Informatica', estudiante: 'Diaz Intriago Mateo Jose', matricula: 'MAT2025004', estado: 'P' },
  { fecha: '2025-04-12', asignatura: 'Aplicaciones Web 1', estudiante: 'Andrade López Valeria Sofia', matricula: 'MAT2025001', estado: 'P' },
  { fecha: '2025-04-12', asignatura: 'Aplicaciones Web 1', estudiante: 'Bermudez Ruiz Juan Carlos', matricula: 'MAT2025002', estado: 'P' },
])

const asignaturasDisponibles = ref([
  { id: 1, nombre: 'Aplicaciones Web 1', paralelo: 'A' },
  { id: 2, nombre: 'Sistemas Operativos', paralelo: 'C' },
  { id: 3, nombre: 'Seguridad Informatica', paralelo: 'B' },
  { id: 4, nombre: 'Fundamentos de Programacion', paralelo: 'A' },
])

const estudiantesDisponibles = ref([
  { id: 1, nombre: 'Andrade López Valeria Sofia', matricula: 'MAT2025001' },
  { id: 2, nombre: 'Bermudez Ruiz Juan Carlos', matricula: 'MAT2025002' },
  { id: 3, nombre: 'Cevallos Ortiz Elena Andrea', matricula: 'MAT2025003' },
  { id: 4, nombre: 'Diaz Intriago Mateo Jose', matricula: 'MAT2025004' },
])

const historialFiltrado = computed(() => {
  let filtrados = historialData.value
  
  if (filtros.value.asignatura) {
    filtrados = filtrados.filter(r => r.asignatura === filtros.value.asignatura)
  }
  
  if (filtros.value.estudiante) {
    filtrados = filtrados.filter(r => r.matricula === filtros.value.estudiante)
  }
  
  if (filtros.value.periodo) {
    const añoPeriodo = filtros.value.periodo.split('-')[0]
    filtrados = filtrados.filter(r => {
      const añoRegistro = r.fecha.split('-')[0]
      return añoRegistro === añoPeriodo
    })
  }
  
  return filtrados
})

const formatoFecha = (fechaISO) => {
  const fecha = new Date(fechaISO)
  return fecha.toLocaleDateString('es-EC', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
}

const filtrarHistorial = () => {
  console.log('Filtrando con:', filtros.value)
}

const resetFiltros = () => {
  filtros.value = {
    asignatura: '',
    estudiante: '',
    periodo: ''
  }
}

const exportarHistorialJSON = () => {
  const datosExportar = {
    metadata: {
      sistema: "Sistema Asistencia ULEAM",
      fecha_exportacion: new Date().toISOString(),
      filtros_aplicados: filtros.value
    },
    historial: historialFiltrado.value
  }
  
  const jsonString = JSON.stringify(datosExportar, null, 2)
  const blob = new Blob([jsonString], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `historial_asistencia_${new Date().toISOString().split('T')[0]}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
  
  alert('✅ Historial exportado como JSON')
}

onMounted(() => {
  // Intentar cargar historial real desde localStorage
  const historialGuardado = localStorage.getItem('historial_asistencias')
  if (historialGuardado) {
    try {
      const historialParseado = JSON.parse(historialGuardado)
      // Transformar formato si es necesario
      console.log('Historial cargado:', historialParseado)
    } catch (error) {
      console.error('Error cargando historial:', error)
    }
  }
})
</script>

<style scoped>
.historial-container {
  min-height: 100vh;
  background: linear-gradient(rgba(255,255,255,0.7), rgba(255,255,255,0.7)), 
              url('/fondo_uleam.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.main-content {
  max-width: 900px;
  margin: 32px auto 0 auto;
  background: #fff;
  border-radius: 7px;
  padding: 32px 30px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.07);
}

h2 {
  margin-top: 0;
  font-size: 23px;
  color: #29476d;
  margin-bottom: 25px;
}

.filtros {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  background: #f7fae3;
  padding: 20px 23px 15px 23px;
  border-radius: 6px;
  margin-bottom: 26px;
  align-items: flex-end;
}

.filtro-group {
  display: flex;
  flex-direction: column;
  min-width: 200px;
}

.filtro-group label {
  font-size: 14px;
  color: #556837;
  font-weight: 600;
  margin-bottom: 5px;
}

.filtro-group select {
  padding: 8px 12px;
  border-radius: 3px;
  border: 1px solid #bcd859;
  font-size: 15px;
  background: white;
}

.btn-limpiar, .btn-exportar {
  padding: 8px 22px;
  border: none;
  border-radius: 3px;
  font-weight: 700;
  cursor: pointer;
  font-size: 15px;
  margin-top: 5px;
}

.btn-limpiar {
  background: #6c757d;
  color: white;
}

.btn-exportar {
  background: #28a745;
  color: white;
}

.btn-limpiar:hover {
  background: #5a6268;
}

.btn-exportar:hover {
  background: #218838;
}

.tabla-historial-seccion {
  margin-top: 18px;
  overflow-x: auto;
}

.tabla-historial {
  width: 100%;
  border-collapse: collapse;
  background: #f7f7f7;
  border-radius: 6px;
  overflow: hidden;
}

.tabla-historial th, .tabla-historial td {
  padding: 12px 10px;
  text-align: left;
  border-bottom: 1px solid #e0e0e0;
  font-size: 15px;
}

.tabla-historial th {
  background: #e8f3c9;
  color: #48602b;
  font-weight: 700;
}

.tabla-historial tbody tr:hover {
  background: #eef8dd;
}

.estado-presente {
  color: #63a518;
  font-weight: 700;
}

.estado-falta {
  color: #e2252b;
  font-weight: 700;
}

.no-data {
  text-align: center;
  padding: 30px !important;
  color: #6c757d;
  font-style: italic;
}

.paginacion {
  margin-top: 20px;
  text-align: center;
  color: #6c757d;
  font-size: 14px;
}
</style>