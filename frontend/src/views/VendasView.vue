<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'
import { requisicao } from '../services/api.js'
import { obterUsuario, limparSessao } from '../services/auth.js'
import { formatarValor, formatarData } from '../utils/formatar.js'

const router = useRouter()
const route = useRoute()

const usuario = obterUsuario()
const vendas = ref([])
const carregando = ref(true)
const erro = ref('')

// Aviso vindo da guarda de navegação caso o vendedor tentar abrir detalhes)
const aviso = ref('')
if (route.query.aviso === 'acesso-negado') {
  aviso.value = 'Acesso negado: somente administradores podem ver os detalhes de uma venda.'
}

async function carregarVendas() {
  carregando.value = true
  erro.value = ''

  try {
    vendas.value = await requisicao('/vendas')
  } catch (e) {
    // 401 já é tratado no api.js (volta para o login)
    if (e.status !== 401) {
      erro.value = 'Não foi possível carregar as vendas.'
    }
  } finally {
    carregando.value = false
  }
}

function sair() {
  limparSessao()
  router.push('/login')
}

onMounted(carregarVendas)
</script>

<template>
  <main class="container">
    <header class="topo">
      <h1>Vendas</h1>
      <div class="usuario-logado">
        <span>{{ usuario.nome }}</span>
        <span class="etiqueta">{{ usuario.papel }}</span>
        <button class="botao botao-secundario" @click="sair">Sair</button>
      </div>
    </header>

    <p v-if="aviso" class="mensagem mensagem-aviso">{{ aviso }}</p>

    <div class="cartao">
      <p v-if="carregando" class="mensagem-info">Carregando vendas...</p>

      <div v-else-if="erro">
        <p class="mensagem mensagem-erro">{{ erro }}</p>
        <button class="botao" @click="carregarVendas">Tentar novamente</button>
      </div>

      <p v-else-if="vendas.length === 0" class="mensagem-info">Nenhuma venda encontrada.</p>

      <div v-else class="tabela-wrapper">
        <table>
          <thead>
            <tr>
              <th>Cliente</th>
              <th class="numero">Valor</th>
              <th>Data</th>
              <th v-if="usuario.papel === 'admin'">Vendedor</th>
              <th v-if="usuario.papel === 'admin'">Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="venda in vendas" :key="venda.id">
              <td>{{ venda.cliente }}</td>
              <td class="numero">{{ formatarValor(venda.valor) }}</td>
              <td>{{ formatarData(venda.data) }}</td>
              <td v-if="usuario.papel === 'admin'">{{ venda.vendedor }}</td>
              <td v-if="usuario.papel === 'admin'">
                <RouterLink :to="`/vendas/${venda.id}`">Ver detalhes</RouterLink>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </main>
</template>