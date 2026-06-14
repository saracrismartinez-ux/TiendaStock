const { DataTypes } = require('sequelize')
const sequelize = require('../config/db')

const Cliente = sequelize.define('cliente', {

    rut: {
        type: DataTypes.STRING,
        allowNull: false,
        primaryKey: true
    },

    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },

    telefono: {
        type: DataTypes.STRING
    }

},{
    tableName:'clientes',
    timestamps: false
})

module.exports = Cliente
