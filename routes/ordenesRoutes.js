const express = require('express')
const {
    obtenerOrdenes,
    obtenerOrdenCliente,
    crearOrden
} = require('../controllers/ordenesController')

const router = express.Router()

router.get('/', obtenerOrdenes)
router.get('/cliente/:clienteRut', obtenerOrdenCliente)
router.post('/cliente/:clienteRut', crearOrden)

module.exports = router
