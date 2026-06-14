const { Cliente, Orden } = require('../models')

const obtenerOrdenes = async (req, res) => {
    try {
        const ordenes = await Orden.findAll()
        res.json(ordenes)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las ordenes' })
    }
}

const obtenerOrdenCliente = async (req, res) => {
    try {
        const { clienteRut } = req.params
        const cliente = await Cliente.findOne({ where: { rut: clienteRut } })

        if (!cliente) {
            return res.status(404).json({ mensaje: 'Cliente no encontrado' })
        }

        const ordenes = await Orden.findAll({ where: { clienteRut: cliente.rut } })
        res.json(ordenes)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las ordenes del cliente' })
    }
}

const crearOrden = async (req, res) => {
    try {
        const { clienteRut } = req.params
        const cliente = await Cliente.findOne({ where: { rut: clienteRut } })

        if (!cliente) {
            return res.status(404).json({ mensaje: 'Cliente no encontrado' })
        }

        const orden = await Orden.create({ clienteRut: cliente.rut })
        res.status(201).json(orden)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear la orden' })
    }
}

module.exports = {
    obtenerOrdenes,
    obtenerOrdenCliente,
    crearOrden
}
