import { Router } from 'express'
import autenticar from '../middlewares/autenticar.js'
import exigirPapel from '../middlewares/exigirPapel.js'
import { listarVendas, detalharVenda } from '../controllers/vendasController.js'

const router = Router()

router.get('/', autenticar, listarVendas)
router.get('/:id', autenticar, exigirPapel('admin'), detalharVenda)

export default router