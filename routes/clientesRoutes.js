const express = require('express')
const { obtenerClientes, obtenerClientePorRut, crearCliente, actualizarCliente } = require('../controllers/clientesController')

const router = express.Router()

router.get('/', obtenerClientes)
router.get('/:rut', obtenerClientePorRut)
router.post('/', crearCliente)
router.put('/:rut', actualizarCliente)

module.exports = router
