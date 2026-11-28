import express from 'express'
import cors from 'cors'
import tratarErros from './middlewares/tratarErros.js'

const app = express()

// Middlewares globais
app.use(cors({ origin: process.env.FRONTEND_URL }))
app.use(express.json())

// Rota de teste
app.get('/api', (req, res) => {
  res.json({ mensagem: 'API funcionando' })
})

// Rotas (vamos adicionar nos próximos passos)

// Rota não encontrada
app.use((req, res) => {
  res.status(404).json({ mensagem: 'Rota não encontrada' })
})

// Middleware de erro (sempre o último)
app.use(tratarErros)

export default app