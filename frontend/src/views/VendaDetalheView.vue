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

onMounted(carregarVenda)
</script>

<template>
  <main>
    <RouterLink to="/vendas">← Voltar para vendas</RouterLink>

    <h1>Detalhes da venda</h1>

    <p v-if="carregando">Carregando...</p>

    <p v-else-if="erro">{{ erro }}</p>

    <div v-else>
      <section>
        <h2>Venda #{{ venda.id }}</h2>
        <p><strong>Cliente:</strong> {{ venda.cliente }}</p>
        <p><strong>Valor:</strong> {{ formatarValor(venda.valor) }}</p>
        <p><strong>Data:</strong> {{ formatarData(venda.data) }}</p>
      </section>

      <section>
        <h2>Vendedor responsável</h2>
        <p><strong>Nome:</strong> {{ venda.vendedor.nome }}</p>
        <p><strong>E-mail:</strong> {{ venda.vendedor.email }}</p>
      </section>
    </div>
  </main>
</template>