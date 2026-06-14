const { DataTypes } = require('sequelize')
const sequelize = require('../config/db')

const Direccion = sequelize.define('direccion', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'id_direccion'
    },

    direccion: {
        type: DataTypes.TEXT,
        allowNull:false
    },

    clienteRut: {
        type: DataTypes.STRING,
        field: 'rut_cliente'
    }

},{
    tableName:'direcciones',
    timestamps: false
})

module.exports = Direccion
