<template>
  <div class="login-container">
    <div class="login-card">
      <img src="/logo_uleam.png" alt="ULEAM" class="logo" />
      <h1>Uleam</h1>
      <p class="subtitulo">UNIVERSIDAD LAICA <br> ELOY ALFARO DE MANABÍ</p>
      <h2>Sistema de Control de Asistencia <br> Docentes ULEAM</h2>
      
      <form @submit.prevent="login" v-if="!mostrarRegistro">
        <input type="text" v-model="formLogin.usuario" placeholder="Usuario" required>
        <input type="password" v-model="formLogin.contrasena" placeholder="Contraseña" required>
        <div class="opciones">
          <label>
            <input type="checkbox" v-model="formLogin.recordar"> Recordar contraseña
          </label>
        </div>
        <button type="submit">INGRESAR</button>
      </form>
      
      <form @submit.prevent="registrar" v-else>
        <input type="text" v-model="formRegistro.usuario" placeholder="Nuevo Usuario" required>
        <input type="password" v-model="formRegistro.contrasena" placeholder="Nueva Contraseña" required>
        <input type="email" v-model="formRegistro.email" placeholder="Correo" required>
        <button type="submit">REGISTRARSE</button>
      </form>
      
      <p>
        <span v-if="!mostrarRegistro">¿Usuario nuevo? </span>
        <span v-else>¿Ya tienes cuenta? </span>
        <a href="#" @click.prevent="mostrarRegistro = !mostrarRegistro">
          {{ mostrarRegistro ? 'Inicia sesión' : 'Regístrate' }}
        </a>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()
const mostrarRegistro = ref(false)

const formLogin = ref({
  usuario: '',
  contrasena: '',
  recordar: false
})

const formRegistro = ref({
  usuario: '',
  contrasena: '',
  email: ''
})

const login = async () => {
  // Simulación de autenticación
  const usuarios = JSON.parse(localStorage.getItem('usuarios_uleam') || '[]')
  const usuarioValido = usuarios.find(u => 
    u.usuario === formLogin.value.usuario && 
    u.contrasena === formLogin.value.contrasena
  )
  
  if (usuarioValido) {
    authStore.login(usuarioValido)
    router.push('/dashboard')
  } else {
    alert('Usuario o contraseña incorrectos')
  }
}

const registrar = () => {
  // Validar correo institucional
  if (!formRegistro.value.email.endsWith('@uleam.edu.ec') && 
      !formRegistro.value.email.endsWith('@uleam.ec')) {
    alert('Debe usar correo institucional ULEAM')
    return
  }
  
  const usuarios = JSON.parse(localStorage.getItem('usuarios_uleam') || '[]')
  
  if (usuarios.some(u => u.usuario === formRegistro.value.usuario)) {
    alert('El usuario ya existe')
    return
  }
  
  const nuevoUsuario = {
    id: usuarios.length + 1,
    ...formRegistro.value,
    nombre: "Nuevo Docente",
    fecha_registro: new Date().toISOString().split('T')[0],
    rol: "DOCENTE"
  }
  
  usuarios.push(nuevoUsuario)
  localStorage.setItem('usuarios_uleam', JSON.stringify(usuarios))
  
  alert('Usuario registrado exitosamente')
  mostrarRegistro.value = false
  formRegistro.value = { usuario: '', contrasena: '', email: '' }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(rgba(255,255,255,0.7), rgba(255,255,255,0.7)), 
              url('/fondo_uleam.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  font-family: Arial, sans-serif;
}

.login-card {
  width: 340px;
  padding: 30px 25px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  text-align: center;
}

.logo {
  width: 95px;
  margin-bottom: 10px;
}

h1 {
  color: #e2252b;
  margin: 0;
}

.subtitulo {
  color: #757575;
  font-size: 13px;
  margin-bottom: 10px;
}

h2 {
  margin: 15px 0 18px 0;
  font-size: 16px;
  color: #3b3b3b;
}

input[type="text"],
input[type="password"],
input[type="email"] {
  width: 92%;
  padding: 10px;
  margin: 8px 0;
  border: 1px solid #cccccc;
  border-radius: 4px;
  font-size: 15px;
}

.opciones {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  margin-bottom: 12px;
}

a {
  color: #7da933;
  text-decoration: none;
}

button {
  width: 100%;
  padding: 10px;
  color: #fff;
  background: #1a8d1f;
  border: none;
  border-radius: 3px;
  font-size: 15px;
  cursor: pointer;
  margin-top: 7px;
}
</style>