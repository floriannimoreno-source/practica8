// Cargar las variables de entorno desde el archivo .env
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')

const app = express()
const PORT = process.env.PORT || 3000

// Middleware para leer JSON en el body de las peticiones
app.use(express.json())

// Montaje de las rutas (la lógica vive en controllers/)
app.use('/productos', require('./routes/productoRoutes'))
app.use('/auth', require('./routes/authRoutes'))

// Conexión a MongoDB y arranque del servidor
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Conectado a MongoDB')
    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`)
    })
  })
  .catch((error) => {
    console.log('Error al conectar con MongoDB:', error.message)
  })
