const express = require('express')
const {
    obtenerDirecciones,
    crearDireccion
} = require('../controllers/direccionescontroller')

const router = express.Router()

router.get('/', obtenerDirecciones)
router.post('/cliente/:clienteRut', crearDireccion)

module.exports = router
