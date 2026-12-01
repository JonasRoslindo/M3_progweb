import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import pool from '../config/db.js'

// Pega
export async function login(req, res) {
  const { email, senha } = req.body || {} //chaves para evitar que dê erro

  // Validação (os dois campos são obrigatórios)
  if (!email || !senha) {
    return res.status(400).json({ mensagem: 'Informe e-mail e senha' })
  }

  // Busca o usuário pelo e-mail
  const [linhas] = await pool.query(
    'SELECT id, nome, senha_hash, papel FROM usuarios WHERE email = ?',
    [email]
  )
  const usuario = linhas[0]

  // E-mail não existe gera 401 genérico
  if (!usuario) {
    return res.status(401).json({ mensagem: 'E-mail ou senha inválidos' })
  }

  // A senha digitada vira um hash novo e é comparada com o hash salvo
  const senhaCorreta = await bcrypt.compare(senha, usuario.senha_hash)

  // Senha errada  gera mesmo 401 genérico
  if (!senhaCorreta) {
    return res.status(401).json({ mensagem: 'E-mail ou senha inválidos' })
  }

  // Gera o token JWT
  const token = jwt.sign(
    { id: usuario.id, papel: usuario.papel },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  )

  // Responde sem o hash da senha, com token e dados seguro do usuário. O Hash ão pode ser revelado no front, pois é usado só no backend
  res.json({
    token,
    usuario: { id: usuario.id, nome: usuario.nome, papel: usuario.papel }
  })
}