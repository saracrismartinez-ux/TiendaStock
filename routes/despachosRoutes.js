const express = require('express')
const { obtenerDespachos, crearDespachoPorOrden } = require('../controllers/despachoControllers')

const router = express.Router()

router.get('/', obtenerDespachos)
router.post('/orden/:ordenId', crearDespachoPorOrden)





module.exports = router
