import 'dotenv/config'
import bcrypt from 'bcryptjs'
import pool from '../src/config/db.js'

async function seed() {
  try {
    // Limpa as tabelas (vendas primeiro por causa da chave estrangeira)
    await pool.query('DELETE FROM vendas')
    await pool.query('DELETE FROM usuarios')
    await pool.query('ALTER TABLE vendas AUTO_INCREMENT = 1')
    await pool.query('ALTER TABLE usuarios AUTO_INCREMENT = 1')

    // Gera o hash a partir da senha de cada usuário, embaralhado em 1024x e o bcrypt gera o salt que é uma string aleatória para cada senha
    const senhaAdmin = await bcrypt.hash('admin123', 10)
    const senhaAna = await bcrypt.hash('ana123', 10)
    const senhaBruno = await bcrypt.hash('bruno123', 10)

    // Insere os usuários
    const sqlUsuario = 'INSERT INTO usuarios (nome, email, senha_hash, papel) VALUES (?, ?, ?, ?)'

    await pool.query(sqlUsuario, ['Jonas Admin', 'admin@loja.com', senhaAdmin, 'admin'])

    const [resultadoAna] = await pool.query(sqlUsuario, ['Ana Souza', 'ana@loja.com', senhaAna, 'vendedor'])
    const [resultadoBruno] = await pool.query(sqlUsuario, ['Bruno Lima', 'bruno@loja.com', senhaBruno, 'vendedor'])

    // Guarda o id gerado de cada vendedor
    const idAna = resultadoAna.insertId
    const idBruno = resultadoBruno.insertId

    // Lista de vendas: [cliente, valor, data, vendedor_id]
    const vendas = [
      ['Mercado Bom Preço', 1250.00, '2026-11-03', idAna],
      ['Padaria Central', 380.50, '2026-11-05', idAna],
      ['Farmácia Vida', 920.00, '2026-11-08', idAna],
      ['Auto Peças Itajaí', 2100.75, '2026-11-12', idAna],
      ['Loja Estilo', 645.90, '2026-11-18', idAna],
      ['Restaurante Sabor', 1580.00, '2026-11-04', idBruno],
      ['Papelaria Escolar', 210.40, '2026-11-09', idBruno],
      ['Academia Forma', 3200.00, '2026-11-14', idBruno],
      ['Pet Shop Amigo', 455.25, '2026-11-20', idBruno],
      ['Ótica Visão', 1875.60, '2026-11-25', idBruno]
    ]

    // Insere cada venda
    const sqlVenda = 'INSERT INTO vendas (cliente, valor, data, vendedor_id) VALUES (?, ?, ?, ?)'

    for (const venda of vendas) {
      await pool.query(sqlVenda, venda)
    }

    console.log('Seed executado: 3 usuários e 10 vendas criados.')
  } catch (erro) {
    console.error('Erro ao executar o seed:', erro.message)
  } finally {
    // Fecha as conexões para o script terminar
    await pool.end()
  }
}

seed()