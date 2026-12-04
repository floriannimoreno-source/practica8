# Práctica 8 — Arquitectura MVC y autenticación con JWT

API REST de productos con Express y Mongoose, organizada con MVC y protegida con JWT.

## Instalación

```bash
npm install
```

Copia `.env.example` a `.env` y completa tus datos:

```
MONGODB_URI=mongodb+srv://USUARIO:CONTRASENA@cluster.mongodb.net/practica8
PORT=3000
JWT_SECRET=escribe_aqui_una_clave_larga_y_dificil_de_adivinar
```

## Ejecución

```bash
npm start
```

## Estructura

```
app.js
models/        Producto.js, Usuario.js
controllers/   productoController.js, authController.js
routes/        productoRoutes.js, authRoutes.js
middlewares/   auth.js
```

## Endpoints

| Método | Ruta             | Descripción                         | Acceso        |
|--------|------------------|-------------------------------------|---------------|
| POST   | /auth/registro   | Registrar un usuario                | Público       |
| POST   | /auth/login      | Iniciar sesión y recibir el token   | Público       |
| GET    | /productos       | Listar todos los productos          | Público       |
| GET    | /productos/:id   | Obtener un producto por id          | Público       |
| POST   | /productos       | Crear un producto                   | Requiere token|
| PUT    | /productos/:id   | Actualizar un producto              | Requiere token|
| DELETE | /productos/:id   | Eliminar un producto                | Requiere token|

Para las rutas protegidas envía el encabezado `Authorization: Bearer TU_TOKEN`.
