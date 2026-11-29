<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { requisicao } from '../services/api.js'
import { salvarSessao } from '../services/auth.js'

const router = useRouter()

const email = ref('')
const senha = ref('')
const erro = ref('')
const carregando = ref(false)

async function entrar() {
  erro.value = ''

  // 1. Validação básica dos campos
  if (!email.value || !senha.value) {
    erro.value = 'Preencha e-mail e senha.'
    return
  }

  if (!email.value.includes('@')) {
    erro.value = 'Informe um e-mail válido.'
    return
  }

  carregando.value = true

  try {
    // 2. Chama a API de login
    const dados = await requisicao('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: email.value, senha: senha.value })
    })

    // 3. Guarda o token e o usuário e vai para a lista
    salvarSessao(dados.token, dados.usuario)
    router.push('/vendas')
  } catch (e) {
    // 4. Mostra o erro
    if (e.status === 401) {
      erro.value = 'E-mail ou senha inválidos.'
    } else {
      erro.value = 'Não foi possível fazer login. Tente novamente.'
    }
  } finally {
    carregando.value = false
  }
}
</script>

<template>
  <main>
    <h1>Gestão de Vendas</h1>

    <form @submit.prevent="entrar" novalidate>
      <label for="email">E-mail</label>
      <input id="email" v-model="email" type="email" />

      <label for="senha">Senha</label>
      <input id="senha" v-model="senha" type="password" />

      <p v-if="erro">{{ erro }}</p>

      <button type="submit" :disabled="carregando">
        {{ carregando ? 'Entrando...' : 'Entrar' }}
      </button>
    </form>
  </main>
</template>