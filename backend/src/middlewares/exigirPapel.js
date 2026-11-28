export default function exigirPapel(...papeisPermitidos) {
  return (req, res, next) => {
    if (!papeisPermitidos.includes(req.usuario.papel)) {
      return res.status(403).json({ mensagem: 'Acesso negado' })
    }

    next()
  }
}