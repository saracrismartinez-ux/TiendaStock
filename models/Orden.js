const { DataTypes } = require('sequelize')
const sequelize = require('../config/db')

const Orden = sequelize.define('orden', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'id_orden'
    },

    fecha: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },

    clienteRut: {
        type: DataTypes.STRING,
        field: 'rut_cliente'
    }
},{
    tableName:'ordenes',
    timestamps: false
})

module.exports = Orden

    
