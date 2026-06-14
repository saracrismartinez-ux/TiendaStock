const { Cliente, Direccion } = require('../models')

const obtenerDirecciones = async (req, res) => {
    try {
        const direcciones = await Direccion.findAll()
        res.json(direcciones)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener las direcciones' })
    }
}

const crearDireccion = async (req, res) => {
    try {
        const { clienteRut } = req.params
        const { direccion } = req.body
        const cliente = await Cliente.findOne({ where: { rut: clienteRut } })

        if (!cliente) {
            return res.status(404).json({ mensaje: 'Cliente no encontrado' })
        }

        if (!direccion) {
            return res.status(400).json({ mensaje: 'La direccion es obligatoria' })
        }

        const nuevaDireccion = await Direccion.create({
            direccion,
            clienteRut: cliente.rut
        })

        res.status(201).json(nuevaDireccion)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al crear la direccion' })
    }
}

module.exports = {
    obtenerDirecciones,
    crearDireccion
}
