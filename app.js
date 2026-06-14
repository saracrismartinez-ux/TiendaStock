const express = require('express')
const { sequelize } = require('./models')

const clientesRoutes = require('./routes/clientesRoutes')
const direccionesRoutes = require('./routes/direccionesRoutes')
const ordenesRoutes = require('./routes/ordenesRoutes')
const despachosRoutes = require('./routes/despachosRoutes')

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.get('/', (req, res) => {
    res.json({ mensaje: 'API TiendaStock funcionando' })
})

app.use('/clientes', clientesRoutes)
app.use('/direcciones', direccionesRoutes)
app.use('/ordenes', ordenesRoutes)
app.use('/despachos', despachosRoutes)

app.use((req, res) => {
    res.status(404).json({ mensaje: 'Ruta no encontrada' })
})

async function iniciarServidor() {
    try {
        await sequelize.authenticate()
        await sequelize.sync()

        app.listen(PORT, () => {
            console.log(`Servidor inicialiozado  en http://localhost:${PORT}`)
        })
    } catch (error) {
        console.error('Error al iniciar la aplicacion:', error)
    }
}

if (require.main === module) {
    iniciarServidor()
}

module.exports = app
