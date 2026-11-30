import pool from '../config/db.js'

// GET /api/vendas - vendedor vê as próprias, admin vê todas
export async function listarVendas(req, res) {
  const { id, papel } = req.usuario

  let vendas

  if (papel === 'admin') {
    const [linhas] = await pool.query(
      `SELECT v.id, v.cliente, v.valor, v.data, u.nome AS vendedor
       FROM vendas v
       JOIN usuarios u ON u.id = v.vendedor_id
       ORDER BY v.data DESC`
    )
    vendas = linhas
  } else {
    const [linhas] = await pool.query(
      `SELECT v.id, v.cliente, v.valor, v.data, u.nome AS vendedor
       FROM vendas v
       JOIN usuarios u ON u.id = v.vendedor_id
       WHERE v.vendedor_id = ?
       ORDER BY v.data DESC`,
      [id]
    )
    vendas = linhas
  }

  res.json(vendas)
}

// GET /api/vendas/:id somente admin
export async function detalharVenda(req, res) {
  const id = Number(req.params.id)

  // Valida o id e gera 400
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ mensagem: 'ID inválido' })
  }

  // Busca a venda junto com o vendedor
  const [linhas] = await pool.query(
    `SELECT v.id, v.cliente, v.valor, v.data,
            u.id AS vendedor_id, u.nome AS vendedor_nome, u.email AS vendedor_email
     FROM vendas v
     JOIN usuarios u ON u.id = v.vendedor_id
     WHERE v.id = ?`,
    [id]
  )
  const venda = linhas[0]

  // Não encontrou gera o 404
  if (!venda) {
    return res.status(404).json({ mensagem: 'Venda não encontrada' })
  }

  // Monta a resposta organizada
  res.json({
    id: venda.id,
    cliente: venda.cliente,
    valor: venda.valor,
    data: venda.data,
    vendedor: {
      id: venda.vendedor_id,
      nome: venda.vendedor_nome,
      email: venda.vendedor_email
    }
  })
}