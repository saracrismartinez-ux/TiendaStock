const { Cliente } = require('../models')

const obtenerClientes = async (req, res) => {
    try {
        const clientes = await Cliente.findAll()
        res.json(clientes)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los clientes' })
    }
}

const obtenerClientePorRut = async (req, res) => {
    try {
        const { rut } = req.params
        const cliente = await Cliente.findOne({ where: { rut } })

        if (!cliente) {
            return res.status(404).json({ mensaje: 'Cliente no encontrado' })
        }

        res.json(cliente)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el cliente' })
    }
}

const crearCliente = async (req, res) => {
    try {
        const { rut, nombre, telefono } = req.body

        if (!rut || !nombre) {
            return res.status(400).json({ mensaje: 'El rut y el nombre son obligatorios' })
        }

        const cliente = await Cliente.create({ rut, nombre, telefono })
        res.status(201).json(cliente)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear el cliente' })
    }
}

const actualizarCliente = async (req, res) => {
    try {
        const { rut } = req.params
        const { nombre, telefono } = req.body
        const cliente = await Cliente.findOne({ where: { rut } })

        if (!cliente) {
            return res.status(404).json({ mensaje: 'Cliente no encontrado' })
        }

        await cliente.update({ nombre, telefono })
        res.json(cliente)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar el cliente' })
    }
}

module.exports = {
    obtenerClientes,
    obtenerClientePorRut,
    crearCliente,
    actualizarCliente
}
