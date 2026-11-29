import { obterToken, limparSessao } from './auth.js'
import router from '../router/index.js'

const URL_API = 'http://localhost:3000/api'

export async function requisicao(caminho, opcoes = {}) {
  // 1. Monta os cabeçalhos
  const cabecalhos = { 'Content-Type': 'application/json' }

  const token = obterToken()
  if (token) {
    cabecalhos.Authorization = `Bearer ${token}`
  }

  // 2. Faz a requisição
  const resposta = await fetch(URL_API + caminho, {
    ...opcoes,
    headers: cabecalhos
  })

  const dados = await resposta.json()

  // 3. Sessão expirada ou token inválido → volta para o login
  if (resposta.status === 401 && caminho !== '/auth/login') {
    limparSessao()
    router.push('/login')
  }

  // 4. Qualquer outro erro → lança para a tela tratar
  if (!resposta.ok) {
    const erro = new Error(dados.mensagem)
    erro.status = resposta.status
    throw erro
  }

  // 5. Deu certo → devolve os dados
  return dados
}