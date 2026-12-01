<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { requisicao } from '../services/api.js'
import { salvarSessao } from '../services/auth.js'

const router = useRouter()

//ref é a variável reativa que não precisa recarregar página para alterar seu valor
const email = ref('')
const senha = ref('')
const erro = ref('')
const carregando = ref(false)

async function entrar() {
  erro.value = ''

  // Validação básica dos campos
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
    // Chama a API de login
    const dados = await requisicao('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: email.value, senha: senha.value })
    })

    // Guarda o token e o usuário e vai para a lista
    salvarSessao(dados.token, dados.usuario)
    router.push('/vendas')
  } catch (e) {
    // Mostra o erro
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
  <main class="pagina-login">
    <div class="cartao">
      <h1>Gestão de Vendas</h1>

      <form class="formulario" @submit.prevent="entrar" novalidate>
        <label for="email">E-mail</label>
        <input id="email" v-model="email" type="email" placeholder="seu@email.com" />

        <label for="senha">Senha</label>
        <input id="senha" v-model="senha" type="password" placeholder="Sua senha" />

        <p v-if="erro" class="mensagem mensagem-erro">{{ erro }}</p>

        <button type="submit" class="botao" :disabled="carregando">
          {{ carregando ? 'Entrando...' : 'Entrar' }}
        </button>
      </form>
    </div>
  </main>
</template>