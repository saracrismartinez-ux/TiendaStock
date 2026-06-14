const sequelize = require('../config/db')

const Categoria = require('./Categoria')
const Producto = require('./Producto')
const Cliente = require('./Cliente')
const Direccion = require('./Direccion')
const Orden = require('./Orden')
const Despacho = require('./Despacho')
const ListaProducto = require('./ListaProducto')

Categoria.hasMany(Producto, {
    foreignKey: 'categoriaId',
    as: 'productos',
    onDelete: 'CASCADE'
})

Producto.belongsTo(Categoria, {
    foreignKey: 'categoriaId',
    as: 'categoria'
})

Cliente.hasMany(Direccion, {
    foreignKey: 'clienteRut',
    sourceKey: 'rut',
    as: 'direcciones',
    onDelete: 'CASCADE'
})

Direccion.belongsTo(Cliente, {
    foreignKey: 'clienteRut',
    targetKey: 'rut',
    as: 'cliente'
})

Cliente.hasMany(Orden, {
    foreignKey: 'clienteRut',
    sourceKey: 'rut',
    as: 'ordenes',
    onDelete: 'CASCADE'
})

Orden.belongsTo(Cliente, {
    foreignKey: 'clienteRut',
    targetKey: 'rut',
    as: 'cliente'
})

Orden.belongsToMany(Producto, {
    through: ListaProducto,
    foreignKey: 'ordenId',
    otherKey: 'productoId',
    as: 'productos'
})

Producto.belongsToMany(Orden, {
    through: ListaProducto,
    foreignKey: 'productoId',
    otherKey: 'ordenId',
    as: 'ordenes'
})

Orden.hasOne(Despacho, {
    foreignKey: 'ordenId',
    as: 'despacho',
    onDelete: 'CASCADE'
})

Despacho.belongsTo(Orden, {
    foreignKey: 'ordenId',
    as: 'orden'
})

Direccion.hasMany(Despacho, {
    foreignKey: 'direccionId',
    as: 'despachos',
    onDelete: 'CASCADE'
})

Despacho.belongsTo(Direccion, {
    foreignKey: 'direccionId',
    as: 'direccion'
})

module.exports = {
    sequelize,
    Categoria,
    Producto,
    Cliente,
    Direccion,
    Orden,
    Despacho,
    ListaProducto
}
