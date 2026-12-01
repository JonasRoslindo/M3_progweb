import { obterToken, limparSessao } from './auth.js'
import router from '../router/index.js'

const URL_API = 'http://localhost:3000/api'

export async function requisicao(caminho, opcoes = {}) {
  // Monta os cabeçalhos
  const cabecalhos = { 'Content-Type': 'application/json' }

  const token = obterToken()
  if (token) {
    cabecalhos.Authorization = `Bearer ${token}` //Bearer é só uma palavra que indica que o que vem a seguir é o Token
  }

  // Faz a requisição, Fetch é o que faz a conexão do front como back
  const resposta = await fetch(URL_API + caminho, {
    ...opcoes,
    headers: cabecalhos
  })

  const dados = await resposta.json()

  // Sessão expirada ou token inválido, volta para o login
  if (resposta.status === 401 && caminho !== '/auth/login') {
    limparSessao()
    router.push('/login')
  }

  // Qualquer outro erro, lança para a tela tratar
  if (!resposta.ok) {
    const erro = new Error(dados.mensagem)
    erro.status = resposta.status
    throw erro
  }

  // Deu certo, devolve os dados
  return dados
}