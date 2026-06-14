const { DataTypes } = require('sequelize')
const sequelize = require('../config/db')

const Despacho = sequelize.define('despacho', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'id_despacho'
    },

    ordenId: {
        type: DataTypes.INTEGER,
        field: 'id_orden'
    },

    direccionId: {
        type: DataTypes.INTEGER,
        field: 'id_direccion'
    }

},{
    tableName:'despachos',
    timestamps: false
})

module.exports = Despacho   
