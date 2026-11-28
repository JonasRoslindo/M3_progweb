export default function tratarErros(erro, req, res, next) {
  console.error(erro)
  res.status(500).json({ mensagem: 'Erro interno do servidor' })
}