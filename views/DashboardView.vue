<template>
  <div class="dashboard-container">
    <LayoutHeader />
    <NavMenu />
    
    <main class="main-content">
      <div class="resumen-seccion">
        <h2 class="resumen-titulo">RESUMEN:</h2>
        <div class="tarjetas">
          <div class="tarjeta" v-for="(item, index) in resumen" :key="index">
            <div class="tarjeta-header" @click="toggleDetalle(index)">
              {{ item.titulo }}
            </div>
            <div class="tarjeta-detalle" :class="{ mostrar: item.mostrar }">
              {{ item.valor }}
            </div>
          </div>
        </div>
      </div>
      
      <div class="export-section">
        <button @click="exportarJSON" class="export-btn">Exportar JSON</button>
        <button @click="exportarXML" class="export-btn">Exportar XML</button>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import LayoutHeader from '@/components/LayoutHeader.vue'
import NavMenu from '@/components/NavMenu.vue'
import { useAsistenciasStore } from '@/stores/asistencias'

const asistenciasStore = useAsistenciasStore()

const resumen = ref([
  { titulo: 'Asignaturas activas', valor: 0, mostrar: false },
  { titulo: 'Asistencias Hoy', valor: 0, mostrar: false },
  { titulo: 'Estudiantes totales', valor: 0, mostrar: false }
])

const toggleDetalle = (index) => {
  resumen.value[index].mostrar = !resumen.value[index].mostrar
}

const exportarJSON = () => {
  const data = {
    resumen: resumen.value,
    fecha: new Date().toISOString()
  }
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `resumen_${new Date().toISOString().split('T')[0]}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

const exportarXML = () => {
  let xmlString = `<?xml version="1.0" encoding="UTF-8"?>
<reporte>
  <fecha>${new Date().toISOString()}</fecha>
  <resumen>`
  
  resumen.value.forEach(item => {
    xmlString += `
    <item>
      <titulo>${item.titulo}</titulo>
      <valor>${item.valor}</valor>
    </item>`
  })
  
  xmlString += '\n  </resumen>\n</reporte>'
  
  const blob = new Blob([xmlString], { type: 'application/xml' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `resumen_${new Date().toISOString().split('T')[0]}.xml`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

onMounted(async () => {
  await asistenciasStore.cargarDatosIniciales()
  resumen.value[0].valor = asistenciasStore.asignaturas.length
  resumen.value[2].valor = asistenciasStore.estudiantes.length
})
</script>

<style scoped>
.dashboard-container {
  min-height: 100vh;
  background: linear-gradient(rgba(255,255,255,0.7), rgba(255,255,255,0.7)), 
              url('/fondo_uleam.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.main-content {
  padding: 20px;
}

.resumen-seccion {
  margin: 28px auto;
  width: 85%;
  max-width: 900px;
  background: #fff;
  padding: 15px 22px 25px 22px;
  border-radius: 7px;
  box-shadow: 0 2px 7px rgba(0,0,0,0.08);
}

.resumen-titulo {
  color: #e2252b;
  font-size: 20px;
  margin: 0 0 22px 2px;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.tarjetas {
  display: flex;
  flex-wrap: wrap;
  gap: 22px;
}

.tarjeta {
  flex: 1 1 250px;
  background: #fafafa;
  border: 1px solid #ececec;
  border-radius: 4px;
  margin-bottom: 16px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.03);
}

.tarjeta-header {
  font-size: 16px;
  font-weight: 600;
  padding: 11px 22px;
  background: #f8f8f8;
  border-bottom: 1px solid #eee;
  cursor: pointer;
}

.tarjeta-detalle {
  padding: 16px 22px;
  font-size: 26px;
  color: #5b891a;
  display: none;
}

.tarjeta-detalle.mostrar {
  display: block;
}

.export-section {
  margin-top: 30px;
  text-align: center;
}

.export-btn {
  margin: 0 10px;
  padding: 10px 20px;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.export-btn:hover {
  background: #218838;
}
</style>