<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { requisicao } from '../services/api.js'
import { formatarValor, formatarData } from '../utils/formatar.js'

const route = useRoute()

const venda = ref(null)
const carregando = ref(true)
const erro = ref('')

async function carregarVenda() {
  carregando.value = true
  erro.value = ''

  try {
    venda.value = await requisicao(`/vendas/${route.params.id}`)
  } catch (e) {
    if (e.status === 404) {
      erro.value = 'Venda não encontrada.'
    } else if (e.status === 400) {
      erro.value = 'O código da venda informado é inválido.'
    } else if (e.status === 403) {
      erro.value = 'Acesso negado: somente administradores podem ver os detalhes.'
    } else if (e.status !== 401) {
      erro.value = 'Não foi possível carregar a venda.'
    }
  } finally {
    carregando.value = false
  }
}

onMounted(carregarVenda) //onMounted carrega os dados das vendas automaticamente
</script>

<template>
  <main class="container">
    <RouterLink to="/vendas" class="link-voltar">← Voltar para vendas</RouterLink>

    <h1>Detalhes da venda</h1>

    <p v-if="carregando" class="mensagem-info">Carregando...</p>

    <p v-else-if="erro" class="mensagem mensagem-erro">{{ erro }}</p>

    <div v-else class="detalhes">
      <section class="cartao">
        <h2>Venda #{{ venda.id }}</h2>
        <div class="campo">
          <span>Cliente</span>
          <strong>{{ venda.cliente }}</strong>
        </div>
        <div class="campo">
          <span>Valor</span>
          <strong>{{ formatarValor(venda.valor) }}</strong>
        </div>
        <div class="campo">
          <span>Data</span>
          <strong>{{ formatarData(venda.data) }}</strong>
        </div>
      </section>

      <section class="cartao">
        <h2>Vendedor responsável</h2>
        <div class="campo">
          <span>Nome</span>
          <strong>{{ venda.vendedor.nome }}</strong>
        </div>
        <div class="campo">
          <span>E-mail</span>
          <strong>{{ venda.vendedor.email }}</strong>
        </div>
      </section>
    </div>
  </main>
</template>