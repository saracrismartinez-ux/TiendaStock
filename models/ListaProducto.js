const { DataTypes } = require('sequelize')
const sequelize = require('../config/db')

const ListaProducto = sequelize.define('lista_producto', {
    ordenId: {
        type: DataTypes.INTEGER,
        field: 'id_orden'
    },
    productoId: {
        type: DataTypes.INTEGER,
        field: 'id_producto'
    },
    cantidad_producto: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: 'lista_productos',
    timestamps: false
})



module.exports = ListaProducto
