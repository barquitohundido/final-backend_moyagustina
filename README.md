## CATÁLOGO DE VINOS PARA CLIENTE DE BS. AS. 
# API REST
Trabajo Práctico Integrador - Back End - Diplomatura Full Stack UTN
Agustina Moya Vellio

## DESARROLLO DEL PROYECTO
API REST para gestionar un catálogo administrado por una asesora comercial de distintas bodegas

## Tecnologías utilizadas
- JavaScript
- Node.js
- Express
- MongoDB
- Mongoose
- bcryptjs
- JWT
- Bruno (pruebas de user)

## Instalación y ejecución

- Clonar el repositorio
- Ejecutar `npm install`
- Configurar el .env siguiendo el .env.example
- Iniciar MongoDB
- Ejecutar `npm run dev`
Servidor: http://localhost:3000

## Rutas & Bruno pruebas

- GET /vinos
- GET /vinos/:id
- POST /vinos
- PATCH /vinos/:id
- DELETE /vinos/:id
- POST /users/register
- POST /users/login
* POST, PATCH y DELETE requieren autenticación mediante JWT

# A futuro
Me gustaría crear una web mobile-first frontend (con React) para que este catálogo pueda ser utilizado real para venta de vinos y comerciales.