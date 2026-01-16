<template>
  <div class="reporte-container">
    <LayoutHeader />
    <NavMenu />
    
    <main class="main-content">
      <h2>Reporte de Asistencia</h2>
      
      <div class="filtros-reporte">
        <div class="filtro-group">
          <label>Asignatura:</label>
          <select v-model="filtros.asignatura">
            <option value="web1a">Aplicaciones Web 1A</option>
            <option value="so">Sistemas Operativos C</option>
            <option value="seguridad">Seguridad Informatica A</option>
            <option value="programacion">Fundamentos de Programacion A</option>
          </select>
        </div>
        
        <div class="filtro-group">
          <label>Fecha:</label>
          <input type="date" v-model="filtros.fecha">
        </div>
        
        <div class="filtro-group">
          <label>Período:</label>
          <select v-model="filtros.periodo">
            <option value="2025-2">2025-2</option>
            <option value="2025-1">2025-1</option>
            <option value="2024-2">2024-2</option>
            <option value="2024-1">2024-1</option>
          </select>
        </div>
        
        <button @click="generarReporte" class="btn-filtrar">Generar Reporte</button>
      </div>
      
      <section class="acciones-reporte">
        <button @click="exportarPDF" class="btn-accion">Exportar a PDF</button>
        <button @click="exportarExcel" class="btn-accion">Exportar a Excel</button>
        <button @click="exportarJSON" class="btn-accion">Exportar a JSON</button>
        <button @click="guardarReporte" class="btn-accion">Guardar Reporte</button>
      </section>
      
      <section class="tabla-reporte-seccion" v-if="reporteGenerado">
        <table class="tabla-reporte" ref="tablaReporte">
          <thead>
            <tr>
              <th>#</th>
              <th>Apellidos y Nombres</th>
              <th>Matrícula</th>
              <th>Asistencia</th>
              <th>Faltas</th>
              <th>% Asistencia</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(estudiante, index) in reporteData" :key="estudiante.id">
              <td>{{ index + 1 }}</td>
              <td>{{ estudiante.nombre }}</td>
              <td>{{ estudiante.matricula }}</td>
              <td>{{ estudiante.asistencias }}</td>
              <td>{{ estudiante.faltas }}</td>
              <td :class="getPorcentajeClase(estudiante.porcentaje)">
                {{ estudiante.porcentaje }}%
              </td>
            </tr>
          </tbody>
        </table>
        
        <div class="resumen-reporte">
          <h3>Resumen del Reporte</h3>
          <div class="resumen-stats">
            <div class="stat">
              <span class="stat-label">Total Estudiantes:</span>
              <span class="stat-value">{{ reporteData.length }}</span>
            </div>
            <div class="stat">
              <span class="stat-label">Asistencia Promedio:</span>
              <span class="stat-value">{{ promedioAsistencia }}%</span>
            </div>
            <div class="stat">
              <span class="stat-label">Total Faltas:</span>
              <span class="stat-value">{{ totalFaltas }}</span>
            </div>
          </div>
        </div>
      </section>
      
      <div v-else class="no-reporte">
        <p>Seleccione filtros y haga clic en "Generar Reporte"</p>
      </div>
    </main>
  </div>
</template>


<script setup>
import { ref, computed } from 'vue'
import * as XLSX from 'xlsx'
import LayoutHeader from '@/components/LayoutHeader.vue'
import NavMenu from '@/components/NavMenu.vue'

const filtros = ref({
  asignatura: 'web1a',
  fecha: new Date().toISOString().split('T')[0],
  periodo: '2025-2'
})

const reporteGenerado = ref(false)

// Datos de ejemplo para el reporte
const reporteData = ref([
  { id: 1, nombre: "Andrade López Valeria Sofia", matricula: "MAT2025001", asistencias: 15, faltas: 2, porcentaje: 88 },
  { id: 2, nombre: "Bermudez Ruiz Juan Carlos", matricula: "MAT2025002", asistencias: 12, faltas: 5, porcentaje: 71 },
  { id: 3, nombre: "Cevallos Ortiz Elena Andrea", matricula: "MAT2025003", asistencias: 16, faltas: 1, porcentaje: 94 },
  { id: 4, nombre: "Diaz Intriago Mateo Jose", matricula: "MAT2025004", asistencias: 14, faltas: 3, porcentaje: 82 },
  { id: 5, nombre: "Mendoza Chonillo Karen Paola", matricula: "MAT2025005", asistencias: 17, faltas: 0, porcentaje: 100 },
])

const promedioAsistencia = computed(() => {
  if (reporteData.value.length === 0) return 0
  const suma = reporteData.value.reduce((acc, curr) => acc + curr.porcentaje, 0)
  return Math.round(suma / reporteData.value.length)
})

const totalFaltas = computed(() => {
  return reporteData.value.reduce((acc, curr) => acc + curr.faltas, 0)
})

const generarReporte = () => {
  reporteGenerado.value = true
  alert(`Reporte generado para:\nAsignatura: ${filtros.value.asignatura}\nFecha: ${filtros.value.fecha}\nPeríodo: ${filtros.value.periodo}`)
}

const getPorcentajeClase = (porcentaje) => {
  if (porcentaje >= 90) return 'excelente'
  if (porcentaje >= 75) return 'bueno'
  if (porcentaje >= 60) return 'regular'
  return 'bajo'
}

// MÉTODO SIMPLIFICADO PARA PDF (sin jspdf-autotable)
const exportarPDF = () => {
  // Verificar si jsPDF está disponible
  if (typeof window.jspdf === 'undefined') {
    alert('Error: jsPDF no está cargado. Usando método alternativo.')
    exportarPDFAlternativo()
    return
  }
  
  const { jsPDF } = window.jspdf
  const doc = new jsPDF()
  
  // Configuración básica
  doc.setFont("helvetica")
  
  // Título
  doc.setFontSize(18)
  doc.setTextColor(26, 141, 31) // Verde ULEAM
  doc.text('UNIVERSIDAD LAICA ELOY ALFARO DE MANABÍ', 105, 20, { align: 'center' })
  
  doc.setFontSize(16)
  doc.setTextColor(226, 37, 43) // Rojo ULEAM
  doc.text('REPORTE DE ASISTENCIA', 105, 30, { align: 'center' })
  
  // Información
  doc.setFontSize(11)
  doc.setTextColor(0, 0, 0)
  doc.text(`Asignatura: ${filtros.value.asignatura}`, 20, 45)
  doc.text(`Fecha: ${filtros.value.fecha}`, 20, 52)
  doc.text(`Período Académico: ${filtros.value.periodo}`, 20, 59)
  
  // Encabezados de tabla
  doc.setFontSize(12)
  doc.setTextColor(255, 255, 255)
  doc.setFillColor(26, 141, 31) // Verde para encabezado
  doc.rect(20, 70, 170, 10, 'F')
  
  const columnas = [
    { texto: '#', x: 25 },
    { texto: 'ESTUDIANTE', x: 35 },
    { texto: 'MATRÍCULA', x: 110 },
    { texto: 'ASIST.', x: 140 },
    { texto: 'FALTAS', x: 160 },
    { texto: '%', x: 180 }
  ]
  
  columnas.forEach(col => {
    doc.text(col.texto, col.x, 77)
  })
  
  // Datos
  doc.setFontSize(10)
  doc.setTextColor(0, 0, 0)
  
  let y = 85
  reporteData.value.forEach((est, index) => {
    // Alternar color de fondo para filas
    if (index % 2 === 0) {
      doc.setFillColor(240, 248, 255)
      doc.rect(20, y - 4, 170, 8, 'F')
    }
    
    doc.text((index + 1).toString(), 25, y)
    doc.text(est.nombre, 35, y)
    doc.text(est.matricula, 110, y)
    doc.text(est.asistencias.toString(), 140, y)
    doc.text(est.faltas.toString(), 160, y)
    doc.text(`${est.porcentaje}%`, 180, y)
    
    y += 8
  })
  
  // Resumen
  y += 10
  doc.setFontSize(12)
  doc.setTextColor(226, 37, 43) // Rojo
  doc.text('RESUMEN DEL REPORTE', 20, y)
  
  doc.setFontSize(11)
  doc.setTextColor(0, 0, 0)
  doc.text(`• Total Estudiantes: ${reporteData.value.length}`, 25, y + 10)
  doc.text(`• Asistencia Promedio: ${promedioAsistencia.value}%`, 25, y + 20)
  doc.text(`• Total Faltas: ${totalFaltas.value}`, 25, y + 30)
  
  // Pie de página
  const fechaGen = new Date().toLocaleDateString('es-EC')
  doc.setFontSize(9)
  doc.setTextColor(100, 100, 100)
  doc.text(`Generado el: ${fechaGen} - Sistema de Asistencia ULEAM v3.0`, 105, 285, { align: 'center' })
  
  // Guardar
  doc.save(`reporte_asistencia_${filtros.value.fecha}.pdf`)
}

// Método alternativo si jsPDF falla
const exportarPDFAlternativo = () => {
  alert('Exportando PDF en formato simplificado...')
  
  // Crear contenido HTML para imprimir
  const contenido = `
    <html>
      <head>
        <title>Reporte de Asistencia</title>
        <style>
          body { font-family: Arial; padding: 20px; }
          h1 { color: #e2252b; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th { background: #1a8d1f; color: white; padding: 10px; }
          td { border: 1px solid #ddd; padding: 8px; }
        </style>
      </head>
      <body>
        <h1>Reporte de Asistencia ULEAM</h1>
        <p><strong>Asignatura:</strong> ${filtros.value.asignatura}</p>
        <p><strong>Fecha:</strong> ${filtros.value.fecha}</p>
        <p><strong>Período:</strong> ${filtros.value.periodo}</p>
        
        <table>
          <tr>
            <th>#</th><th>Estudiante</th><th>Matrícula</th><th>Asist.</th><th>Faltas</th><th>%</th>
          </tr>
          ${reporteData.value.map((est, index) => `
            <tr>
              <td>${index + 1}</td>
              <td>${est.nombre}</td>
              <td>${est.matricula}</td>
              <td>${est.asistencias}</td>
              <td>${est.faltas}</td>
              <td>${est.porcentaje}%</td>
            </tr>
          `).join('')}
        </table>
        
        <h3>Resumen</h3>
        <p>Total Estudiantes: ${reporteData.value.length}</p>
        <p>Asistencia Promedio: ${promedioAsistencia.value}%</p>
        <p>Total Faltas: ${totalFaltas.value}</p>
      </body>
    </html>
  `
  
  // Abrir ventana para imprimir
  const ventana = window.open('', '_blank')
  ventana.document.write(contenido)
  ventana.document.close()
  ventana.print()
}

const exportarExcel = () => {
  const datosExcel = reporteData.value.map((est, index) => ({
    '#': index + 1,
    'Apellidos y Nombres': est.nombre,
    'Matrícula': est.matricula,
    'Asistencias': est.asistencias,
    'Faltas': est.faltas,
    '% Asistencia': `${est.porcentaje}%`
  }))
  
  const ws = XLSX.utils.json_to_sheet(datosExcel)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, "Asistencia")
  XLSX.writeFile(wb, `reporte_asistencia_${filtros.value.fecha}.xlsx`)
}

const exportarJSON = () => {
  const datosExportar = {
    metadata: {
      sistema: "Sistema Asistencia ULEAM",
      fecha_generacion: new Date().toISOString(),
      asignatura: filtros.value.asignatura,
      fecha: filtros.value.fecha,
      periodo: filtros.value.periodo
    },
    resumen: {
      total_estudiantes: reporteData.value.length,
      promedio_asistencia: promedioAsistencia.value,
      total_faltas: totalFaltas.value
    },
    datos: reporteData.value
  }
  
  const jsonString = JSON.stringify(datosExportar, null, 2)
  const blob = new Blob([jsonString], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `reporte_asistencia_${filtros.value.fecha}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
  
  alert('✅ Reporte exportado como JSON')
}

const guardarReporte = () => {
  const reporte = {
    id: Date.now(),
    ...filtros.value,
    fecha_generacion: new Date().toISOString(),
    datos: reporteData.value
  }
  
  let reportesGuardados = JSON.parse(localStorage.getItem('reportes_guardados') || '[]')
  reportesGuardados.push(reporte)
  localStorage.setItem('reportes_guardados', JSON.stringify(reportesGuardados))
  
  alert('✅ Reporte guardado en el sistema')
}
</script>

<style scoped>
.reporte-container {
  min-height: 100vh;
  background: linear-gradient(rgba(255,255,255,0.7), rgba(255,255,255,0.7)), 
              url('/fondo_uleam.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.main-content {
  max-width: 1000px;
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

.filtros-reporte {
  display: flex;
  gap: 20px;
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

.filtro-group select,
.filtro-group input[type="date"] {
  padding: 8px 12px;
  border-radius: 3px;
  border: 1px solid #bcd859;
  font-size: 15px;
  background: white;
}

.btn-filtrar {
  padding: 9px 24px;
  background: #88b80b;
  color: #fff;
  border: none;
  border-radius: 3px;
  font-weight: 700;
  cursor: pointer;
  font-size: 16px;
  transition: background 0.17s;
}

.btn-filtrar:hover {
  background: #7da932;
}

.acciones-reporte {
  display: flex;
  gap: 14px;
  margin: 0 0 18px 3px;
  flex-wrap: wrap;
}

.btn-accion {
  background: #dadac7;
  color: #333;
  border: none;
  border-radius: 3px;
  padding: 9px 20px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.16s;
  border: 1px solid #d3e395;
}

.btn-accion:hover {
  background: #b6da68;
}

.tabla-reporte-seccion {
  margin-top: 18px;
  overflow-x: auto;
}

.tabla-reporte {
  width: 100%;
  border-collapse: collapse;
  background: #f7f7f7;
  border-radius: 6px;
  overflow: hidden;
}

.tabla-reporte th, .tabla-reporte td {
  padding: 12px 10px;
  text-align: left;
  border-bottom: 1px solid #e0e0e0;
  font-size: 15px;
}

.tabla-reporte th {
  background: #e8f3c9;
  color: #48602b;
  font-weight: 700;
}

.tabla-reporte tbody tr:hover {
  background: #eef8dd;
}

.excelente {
  color: #28a745;
  font-weight: bold;
}

.bueno {
  color: #17a2b8;
  font-weight: bold;
}

.regular {
  color: #ffc107;
  font-weight: bold;
}

.bajo {
  color: #dc3545;
  font-weight: bold;
}

.resumen-reporte {
  margin-top: 30px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 6px;
  border-left: 4px solid #1a8d1f;
}

.resumen-reporte h3 {
  color: #29476d;
  margin-bottom: 15px;
}

.resumen-stats {
  display: flex;
  gap: 40px;
  flex-wrap: wrap;
}

.stat {
  display: flex;
  flex-direction: column;
}

.stat-label {
  font-size: 14px;
  color: #6c757d;
  margin-bottom: 5px;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #1a8d1f;
}

.no-reporte {
  text-align: center;
  padding: 50px;
  color: #6c757d;
  font-style: italic;
  font-size: 18px;
}
</style>