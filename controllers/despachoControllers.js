const { Despacho, Direccion, Orden } = require('../models')

const obtenerDespachos = async (req, res) => {
    try {
        const despachos = await Despacho.findAll()
        res.json(despachos)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los despachos' })
    }
}

const crearDespachoPorOrden = async (req, res) => {
    try {
        const { ordenId } = req.params
        const { direccionId } = req.body
        const orden = await Orden.findByPk(ordenId)
        const direccion = await Direccion.findByPk(direccionId)

        if (!orden) {
            return res.status(404).json({ mensaje: 'Orden no encontrada' })
        }

        if (!direccion) {
            return res.status(404).json({ mensaje: 'Direccion no encontrada' })
        }

        const despachoExistente = await Despacho.findOne({ where: { ordenId } })

        if (despachoExistente) {
            return res.status(400).json({ mensaje: 'La orden ya tiene un despacho' })
        }

        const despacho = await Despacho.create({
            ordenId,
            direccionId
        })

        res.status(201).json(despacho)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear el despacho' })
    }
}

module.exports = {
    obtenerDespachos,
    crearDespachoPorOrden
}
