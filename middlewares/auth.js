const jwt = require('jsonwebtoken')

// Verifica el token del encabezado Authorization: Bearer <token>
const verificarToken = (req, res, next) => {
  const encabezado = req.headers.authorization

  // El encabezado debe existir y empezar con 'Bearer '
  if (!encabezado || !encabezado.startsWith('Bearer ')) {
    return res.status(401).json({ mensaje: 'Falta el token de autenticacion' })
  }

  const token = encabezado.split(' ')[1]

  try {
    // Si el token es válido, guardamos sus datos en req.usuario y seguimos
    req.usuario = jwt.verify(token, process.env.JWT_SECRET)
    next()
  } catch (error) {
    // Token alterado o expirado
    res.status(401).json({ mensaje: 'Token invalido o expirado' })
  }
}

module.exports = verificarToken
