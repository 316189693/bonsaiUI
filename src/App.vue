<script setup lang="ts">
import { ref } from 'vue'
import { login, register } from './api/auth'

const email = ref('')
const password = ref('')
const token = ref('')
const status = ref('')

async function doRegister() {
  status.value = 'registering...'
  try {
    const r = await register(email.value, password.value)
    token.value = r.accessToken
    status.value = 'registered'
  } catch (e: any) {
    status.value = e?.message ?? 'register failed'
  }
}

async function doLogin() {
  status.value = 'logging in...'
  try {
    const r = await login(email.value, password.value)
    token.value = r.accessToken
    status.value = 'logged in'
  } catch (e: any) {
    status.value = e?.message ?? 'login failed'
  }
}
</script>

<template>
  <main style="max-width: 520px; margin: 40px auto; font-family: ui-sans-serif, system-ui;">
    <h1>Bonsai</h1>
    <p>Register/Login</p>

    <div style="display: grid; gap: 12px;">
      <label>
        Email
        <input v-model="email" type="email" style="width: 100%; padding: 8px;" />
      </label>

      <label>
        Password
        <input v-model="password" type="password" style="width: 100%; padding: 8px;" />
      </label>

      <div style="display:flex; gap: 12px;">
        <button @click="doRegister">Register</button>
        <button @click="doLogin">Login</button>
      </div>

      <div>
        <div>Status: {{ status }}</div>
        <div v-if="token" style="word-break: break-all;">Token: {{ token }}</div>
      </div>
    </div>
  </main>
</template>
