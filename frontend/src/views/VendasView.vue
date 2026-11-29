<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'
import { requisicao } from '../services/api.js'
import { obterUsuario, limparSessao } from '../services/auth.js'

const router = useRouter()
const route = useRoute()

const usuario = obterUsuario()
const vendas = ref([])
const carregando = ref(true)
const erro = ref('')

// Aviso vindo da guarda de navegação (vendedor tentou abrir detalhes)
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

function formatarValor(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function formatarData(data) {
  const [ano, mes, dia] = data.split('-')
  return `${dia}/${mes}/${ano}`
}

onMounted(carregarVendas)
</script>

<template>
  <main>
    <header>
      <h1>Vendas</h1>
      <div>
        <span>{{ usuario.nome }} ({{ usuario.papel }})</span>
        <button @click="sair">Sair</button>
      </div>
    </header>

    <p v-if="aviso">{{ aviso }}</p>

    <!-- Estados: carregando, erro, vazio, lista -->
    <p v-if="carregando">Carregando vendas...</p>

    <div v-else-if="erro">
      <p>{{ erro }}</p>
      <button @click="carregarVendas">Tentar novamente</button>
    </div>

    <p v-else-if="vendas.length === 0">Nenhuma venda encontrada.</p>

    <table v-else>
      <thead>
        <tr>
          <th>Cliente</th>
          <th>Valor</th>
          <th>Data</th>
          <th v-if="usuario.papel === 'admin'">Vendedor</th>
          <th v-if="usuario.papel === 'admin'">Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="venda in vendas" :key="venda.id">
          <td>{{ venda.cliente }}</td>
          <td>{{ formatarValor(venda.valor) }}</td>
          <td>{{ formatarData(venda.data) }}</td>
          <td v-if="usuario.papel === 'admin'">{{ venda.vendedor }}</td>
          <td v-if="usuario.papel === 'admin'">
            <RouterLink :to="`/vendas/${venda.id}`">Ver detalhes</RouterLink>
          </td>
        </tr>
      </tbody>
    </table>
  </main>
</template>