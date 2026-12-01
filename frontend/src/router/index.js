import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import VendasView from '../views/VendasView.vue'
import VendaDetalheView from '../views/VendaDetalheView.vue'
import { obterToken, obterUsuario } from '../services/auth.js'

const router = createRouter({
  //createWebHistory deixa a url mais limpa
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/vendas' },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    {
      path: '/vendas',
      name: 'vendas',
      component: VendasView,
      meta: { papeis: ['vendedor', 'admin'] }
    },
    {
      path: '/vendas/:id',
      name: 'venda-detalhe',
      component: VendaDetalheView,
      meta: { papeis: ['admin'] }
    },
    { path: '/:pathMatch(.*)*', redirect: '/login' },    //rota coringa, redireciona para a tela de login
  ]
})

// Guarda de navegação: roda antes de toda troca de tela
router.beforeEach((to) => {
  const papeisPermitidos = to.meta.papeis

  // Rota sem papeis no meta é pública (login)
  if (!papeisPermitidos) {
    return true
  }

  // Rota protegida sem login, vai para o login
  const token = obterToken()
  const usuario = obterUsuario()

  if (!token || !usuario) {
    return '/login'
  }

  // Logado, mas sem o papel necessário, volta para a lista com aviso
  if (!papeisPermitidos.includes(usuario.papel)) {
    return { path: '/vendas', query: { aviso: 'acesso-negado' } }
  }

  // Tudo certo e deixa entrar
  return true
})

export default router