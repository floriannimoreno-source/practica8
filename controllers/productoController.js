const Producto = require('../models/Producto')

// Indica si el body trae todos los campos obligatorios
function datosCompletos({ nombre, descripcion, precio }) {
  return (
    nombre !== undefined &&
    descripcion !== undefined &&
    precio !== undefined
  )
}

// GET /productos -> lista todos los productos
const listarProductos = async (req, res) => {
  try {
    const productos = await Producto.find()
    res.json(productos)
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al listar los productos' })
  }
}

// GET /productos/:id -> obtiene un producto por su _id
const obtenerProducto = async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id)
    if (!producto) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }
    res.json(producto)
  } catch (error) {
    // El id no tiene un formato válido de ObjectId
    res.status(400).json({ mensaje: 'Id no valido' })
  }
}

// POST /productos -> crea un producto
const crearProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio } = req.body
    const nuevo = await Producto.create({ nombre, descripcion, precio })
    res.status(201).json(nuevo)
  } catch (error) {
    // Faltan campos o no cumplen las validaciones del schema
    res.status(400).json({ mensaje: 'Datos invalidos o incompletos' })
  }
}

// PUT /productos/:id -> actualiza un producto
const actualizarProducto = async (req, res) => {
  try {
    // Con PUT se esperan todos los campos
    if (!datosCompletos(req.body)) {
      return res.status(400).json({ mensaje: 'Faltan campos obligatorios' })
    }

    const { nombre, descripcion, precio } = req.body
    const actualizado = await Producto.findByIdAndUpdate(
      req.params.id,
      { nombre, descripcion, precio },
      { new: true, runValidators: true }
    )

    if (!actualizado) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }
    res.status(200).json(actualizado)
  } catch (error) {
    // Id invalido o datos que no pasan las validaciones
    res.status(400).json({ mensaje: 'Id o datos no validos' })
  }
}

// DELETE /productos/:id -> elimina un producto
const eliminarProducto = async (req, res) => {
  try {
    const eliminado = await Producto.findByIdAndDelete(req.params.id)
    if (!eliminado) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }
    res.status(200).json({
      mensaje: 'Producto eliminado correctamente',
      producto: eliminado
    })
  } catch (error) {
    res.status(400).json({ mensaje: 'Id no valido' })
  }
}

module.exports = {
  listarProductos,
  obtenerProducto,
  crearProducto,
  actualizarProducto,
  eliminarProducto
}
