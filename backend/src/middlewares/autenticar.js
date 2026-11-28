import jwt from 'jsonwebtoken'

export default function autenticar(req, res, next) {
  const cabecalho = req.headers.authorization

  // Sem cabeçalho ou fora do formato "Bearer <token>" gera 401
  if (!cabecalho || !cabecalho.startsWith('Bearer ')) {
    return res.status(401).json({ mensagem: 'Token não informado' })
  }

  // Separa o token da palavra "Bearer"
  const token = cabecalho.split(' ')[1]

  try {
    // Valida a assinatura e a expiração
    const dados = jwt.verify(token, process.env.JWT_SECRET)

    // Guarda os dados do usuário para as próximas funções
    req.usuario = { id: dados.id, papel: dados.papel }

    // Libera a requisição
    next()
  } catch (erro) {
    // Token inválido, alterado ou expirado gera 401
    return res.status(401).json({ mensagem: 'Token inválido ou expirado' })
  }
}