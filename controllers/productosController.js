const Producto = require('../models/Producto')

async function listarProductos() {
    try {
        const productos = await Producto.findAll()
        console.log('Productos:', productos.map(p => p.toJSON()))
    } catch (error) {
        console.error('Error al listar productos:', error)
    }   
}

async function crearProducto(nombre, precio, stock, categoriaId) {
    try {
    const producto = await Producto.create({nombre, precio, stock, categoriaId})
    console.log('Producto creado:', producto.toJSON())
    } catch (error) {
        console.error('Error al crear producto:', error)
    }
}

async function actualizarProducto(id, datosActualizados){
    try {
        await Producto.update(datosActualizados, {where: {id}})
        console.log('Producto actualizado')
    } catch (error) {
        console.error('Error al actualizar producto:', error)
    }
}

async function eliminarProducto(id){
    try {
        await Producto.destroy({where: {id}})
        console.log('Producto eliminado')
    } catch (error) {
        console.error('Error al eliminar producto:', error)
    }  
} 

module.exports = {
    listarProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto
}

