const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// POST /auth/registro -> registra un usuario nuevo
const registrar = async (req, res) => {
  try {
    const { nombre, email, password } = req.body

    // Validar que lleguen los tres campos
    if (!nombre || !email || !password) {
      return res.status(400).json({ mensaje: 'Faltan campos obligatorios' })
    }

    // Verificar que el email no este registrado
    const existente = await Usuario.findOne({ email })
    if (existente) {
      return res.status(409).json({ mensaje: 'El email ya esta registrado' })
    }

    // Encriptar la contraseña antes de guardarla
    const passwordEncriptada = await bcrypt.hash(password, 10)
    const usuario = await Usuario.create({
      nombre,
      email,
      password: passwordEncriptada
    })

    // Responder SIN la contraseña
    res.status(201).json({
      mensaje: 'Usuario registrado',
      usuario: {
        _id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email
      }
    })
  } catch (error) {
    // 11000 = email duplicado (por si dos peticiones llegan a la vez)
    if (error.code === 11000) {
      return res.status(409).json({ mensaje: 'El email ya esta registrado' })
    }
    res.status(500).json({ mensaje: 'Error al registrar el usuario' })
  }
}

// POST /auth/login -> valida credenciales y devuelve un token JWT
const login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res
        .status(400)
        .json({ mensaje: 'Email y password son obligatorios' })
    }

    // Mismo mensaje si el email no existe o la contraseña es incorrecta,
    // para no revelar si el correo esta registrado
    const usuario = await Usuario.findOne({ email })
    if (!usuario) {
      return res.status(401).json({ mensaje: 'Credenciales invalidas' })
    }

    const coincide = await bcrypt.compare(password, usuario.password)
    if (!coincide) {
      return res.status(401).json({ mensaje: 'Credenciales invalidas' })
    }

    // Token con el id del usuario, firmado con la clave del .env, expira en 1 hora
    const token = jwt.sign({ id: usuario._id }, process.env.JWT_SECRET, {
      expiresIn: '1h'
    })

    res.status(200).json({
      mensaje: 'Login exitoso',
      token,
      usuario: {
        _id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email
      }
    })
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al iniciar sesion' })
  }
}

module.exports = { registrar, login }
