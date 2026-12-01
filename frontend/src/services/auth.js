const CHAVE_TOKEN = 'token'
const CHAVE_USUARIO = 'usuario'

export function salvarSessao(token, usuario) {
  localStorage.setItem(CHAVE_TOKEN, token)
  localStorage.setItem(CHAVE_USUARIO, JSON.stringify(usuario))
}

export function obterToken() {
  return localStorage.getItem(CHAVE_TOKEN)
}

export function obterUsuario() {
  const texto = localStorage.getItem(CHAVE_USUARIO)
  return texto ? JSON.parse(texto) : null // se existe texto, converte em objeto, se não, devolve null
}

export function limparSessao() {
  localStorage.removeItem(CHAVE_TOKEN)
  localStorage.removeItem(CHAVE_USUARIO)
}