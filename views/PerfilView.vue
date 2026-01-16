<template>
  <div class="perfil-container">
    <LayoutHeader />
    <NavMenu />
    
    <main class="main-content">
      <h2>Mi Perfil</h2>
      
      <form @submit.prevent="guardarPerfil" class="perfil-form">
        <!-- Sección información personal -->
        <fieldset class="perfil-section" :disabled="!editando">
          <legend>Información Personal</legend>
          <div class="form-group">
            <label>Nombre completo:</label>
            <input type="text" v-model="perfil.nombreCompleto" readonly>
          </div>
        </fieldset>

        <!-- Sección de contacto -->
        <fieldset class="perfil-section" :disabled="!editando">
          <legend>Datos de Contacto</legend>
          <div class="form-group">
            <label>Dirección de correo:</label>
            <input type="email" v-model="perfil.correo">
            <span class="nota-campo">Visible para otros participantes del curso</span>
          </div>
        </fieldset>

        <!-- Sección geográfica -->
        <fieldset class="perfil-section" :disabled="!editando">
          <legend>Información Geográfica</legend>
          <div class="form-group">
            <label>País:</label>
            <input type="text" v-model="perfil.pais">
          </div>
          <div class="form-group">
            <label>Ciudad:</label>
            <input type="text" v-model="perfil.ciudad">
          </div>
        </fieldset>

        <!-- Configuración regional -->
        <fieldset class="perfil-section" :disabled="!editando">
          <legend>Configuración Regional</legend>
          <div class="form-group">
            <label>Zona horaria:</label>
            <select v-model="perfil.zonaHoraria">
              <option value="America/Guayaquil">America/Guayaquil</option>
              <option value="America/Bogota">America/Bogota</option>
              <option value="America/Lima">America/Lima</option>
              <option value="America/Caracas">America/Caracas</option>
            </select>
          </div>
        </fieldset>

        <!-- Información del sistema -->
        <fieldset class="perfil-section" disabled>
          <legend>Información del Sistema</legend>
          <div class="form-group">
            <label>Último acceso:</label>
            <input type="text" :value="formatoFecha(perfil.ultimoAcceso)" readonly>
          </div>
          <div class="form-group">
            <label>Registros de asistencia:</label>
            <input type="text" :value="perfil.totalRegistros" readonly>
          </div>
        </fieldset>

        <!-- Acciones -->
        <div class="acciones-perfil">
          <button type="button" @click="iniciarEdicion" v-if="!editando" class="editar-btn">
            Editar Perfil
          </button>
          <button type="submit" v-if="editando" class="guardar-btn">
            Guardar Cambios
          </button>
          <button type="button" @click="cancelarEdicion" v-if="editando" class="cancelar-btn">
            Cancelar
          </button>
          <button type="button" @click="exportarPerfilJSON" class="exportar-btn">
            Exportar Perfil JSON
          </button>
        </div>
      </form>
      
      <!-- Mensajes de confirmación -->
      <div v-if="mensaje" class="mensaje-alerta" :class="mensaje.tipo">
        {{ mensaje.texto }}
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import LayoutHeader from '@/components/LayoutHeader.vue'
import NavMenu from '@/components/NavMenu.vue'

const editando = ref(false)
const perfil = ref({
  nombreCompleto: "MARIA ELIZABETH VELEZ MACIAS",
  correo: "maria_velez@uleam.ec",
  pais: "Ecuador",
  ciudad: "MANTA",
  zonaHoraria: "America/Guayaquil",
  ultimoAcceso: new Date().toISOString(),
  totalRegistros: 0
})

const perfilOriginal = ref({})
const mensaje = ref(null)

const iniciarEdicion = () => {
  // Guardar copia del perfil original
  perfilOriginal.value = { ...perfil.value }
  editando.value = true
}

const cancelarEdicion = () => {
  // Restaurar valores originales
  perfil.value = { ...perfilOriginal.value }
  editando.value = false
  mostrarMensaje('Edición cancelada', 'info')
}

const guardarPerfil = () => {
  // Validar correo institucional
  if (!perfil.value.correo.endsWith('@uleam.edu.ec') && 
      !perfil.value.correo.endsWith('@uleam.ec')) {
    mostrarMensaje('Debe usar correo institucional ULEAM', 'error')
    return
  }
  
  // Actualizar último acceso
  perfil.value.ultimoAcceso = new Date().toISOString()
  
  // Guardar en localStorage
  localStorage.setItem('perfil_docente', JSON.stringify(perfil.value))
  
  editando.value = false
  mostrarMensaje('Perfil actualizado correctamente', 'success')
}

const exportarPerfilJSON = () => {
  const datosExportar = {
    metadata: {
      sistema: "Sistema Asistencia ULEAM",
      fecha_exportacion: new Date().toISOString(),
      tipo: "perfil_docente"
    },
    perfil: perfil.value
  }
  
  const jsonString = JSON.stringify(datosExportar, null, 2)
  const blob = new Blob([jsonString], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `perfil_${perfil.value.nombreCompleto.replace(/\s+/g, '_')}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
  
  mostrarMensaje('Perfil exportado como JSON', 'success')
}

const formatoFecha = (fechaISO) => {
  if (!fechaISO) return 'Nunca'
  const fecha = new Date(fechaISO)
  return fecha.toLocaleDateString('es-EC', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const mostrarMensaje = (texto, tipo) => {
  mensaje.value = { texto, tipo }
  setTimeout(() => {
    mensaje.value = null
  }, 3000)
}

const calcularTotalRegistros = () => {
  const historial = JSON.parse(localStorage.getItem('historial_asistencias') || '[]')
  perfil.value.totalRegistros = historial.length
}

onMounted(() => {
  // Cargar perfil desde localStorage
  const perfilGuardado = localStorage.getItem('perfil_docente')
  if (perfilGuardado) {
    try {
      perfil.value = JSON.parse(perfilGuardado)
    } catch (error) {
      console.error('Error cargando perfil:', error)
    }
  }
  
  calcularTotalRegistros()
})
</script>

<style scoped>
.perfil-container {
  min-height: 100vh;
  background: linear-gradient(rgba(255,255,255,0.7), rgba(255,255,255,0.7)), 
              url('/fondo_uleam.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.main-content {
  max-width: 700px;
  margin: 32px auto 0 auto;
  background: #fff;
  border-radius: 7px;
  padding: 32px 30px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.07);
}

h2 {
  margin-top: 0;
  font-size: 22px;
  color: #29476d;
  margin-bottom: 25px;
}

.perfil-form {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.perfil-section {
  border: 1px solid #c7e09a;
  border-radius: 6px;
  padding: 20px 25px 15px 25px;
  margin-bottom: 0;
}

.perfil-section legend {
  font-weight: 700;
  color: #689100;
  font-size: 16px;
  padding: 0 10px;
}

.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 15px;
}

.form-group label {
  font-size: 15px;
  font-weight: 600;
  color: #555;
  margin-bottom: 6px;
}

input[type="text"],
input[type="email"],
select {
  margin-top: 6px;
  padding: 10px 12px;
  border-radius: 3px;
  border: 1px solid #c5d279;
  font-size: 15px;
  width: 100%;
}

input[readonly] {
  background: #f3f4e9;
  cursor: not-allowed;
}

.nota-campo {
  font-size: 12px;
  color: #955c2e;
  margin-top: 5px;
  font-style: italic;
}

.acciones-perfil {
  display: flex;
  gap: 15px;
  justify-content: flex-end;
  margin-top: 20px;
  flex-wrap: wrap;
}

.editar-btn,
.guardar-btn,
.cancelar-btn,
.exportar-btn {
  padding: 12px 28px;
  border: none;
  border-radius: 3px;
  font-weight: 700;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.18s;
}

.editar-btn {
  background: #95db35;
  color: #fff;
}

.editar-btn:hover {
  background: #7da932;
}

.guardar-btn {
  background: #29a15a;
  color: #fff;
}

.guardar-btn:hover {
  background: #227f47;
}

.cancelar-btn {
  background: #e57b53;
  color: #fff;
}

.cancelar-btn:hover {
  background: #ae5c34;
}

.exportar-btn {
  background: #17a2b8;
  color: #fff;
}

.exportar-btn:hover {
  background: #138496;
}

.mensaje-alerta {
  margin-top: 20px;
  padding: 15px;
  border-radius: 5px;
  text-align: center;
  font-weight: bold;
}

.mensaje-alerta.success {
  background-color: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.mensaje-alerta.error {
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

.mensaje-alerta.info {
  background-color: #d1ecf1;
  color: #0c5460;
  border: 1px solid #bee5eb;
}
</style>