# API REST de Tareas con Swagger

## Descripción
API REST para gestión de tareas utilizando Node.js, Express, MySQL y Swagger para documentación.

## Instalación

### Requisitos previos
- Node.js (v14+)
- MySQL (v8.0+)

### Pasos de instalación

1. **Clonar o descargar el proyecto**
```bash
cd api-tareas-swagger
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar la base de datos**
- Ejecutar el script SQL:
```bash
"C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p < setup.sql
```

4. **Configurar variables de entorno**
- Editar `.env` con tus credenciales de MySQL:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_NAME=tareas_db
DB_PORT=3306
SERVER_PORT=4000
```

5. **Iniciar el servidor**
```bash
npm start
```

## 📚 Documentación

- **Swagger UI:** http://localhost:4000/api-docs
- **API Base URL:** http://localhost:4000/api

## 🔌 Endpoints

### 1. Obtener todas las tareas
```
GET /api/tareas
```
**Respuesta:** 200 OK con lista de tareas

### 2. Obtener tarea por ID
```
GET /api/tareas/:id
```
**Respuesta:** 200 OK o 404 si no existe

### 3. Crear tarea
```
POST /api/tareas
Content-Type: application/json

{
  "titulo": "Mi tarea",
  "descripcion": "Descripción",
  "estado": "pendiente"
}
```
**Respuesta:** 201 Created

### 4. Actualizar tarea completa
```
PUT /api/tareas/:id
Content-Type: application/json

{
  "titulo": "Título actualizado",
  "descripcion": "Nueva descripción",
  "estado": "en_progreso"
}
```
**Respuesta:** 200 OK

### 5. Actualizar solo el estado
```
PATCH /api/tareas/:id/estado
Content-Type: application/json

{
  "estado": "completada"
}
```
**Respuesta:** 200 OK

### 6. Eliminar tarea
```
DELETE /api/tareas/:id
```
**Respuesta:** 200 OK o 404 si no existe

## Estructura del Proyecto

```
api-tareas-swagger/
├── src/
│   ├── app.js                 # Configuración de Express
│   ├── config/
│   │   ├── db.js              # Conexión a MySQL
│   │   └── swagger.js         # Configuración de Swagger
│   ├── controllers/
│   │   └── tareas.controller.js  # Lógica de negocio
│   └── routes/
│       └── tareas.routes.js   # Definición de rutas
├── server.js                  # Punto de entrada
├── package.json               # Dependencias
├── .env                       # Variables de entorno
├── setup.sql                  # Script de BD
└── README.md                  # Este archivo
```

## Pruebas

Usa Swagger UI (http://localhost:4000/api-docs) para probar todos los endpoints:
1. **Try it out** en cada endpoint
2. Ingresa los parámetros requeridos
3. Ejecuta y verifica las respuestas

## Tecnologías

- **Node.js** - Runtime de JavaScript
- **Express** - Framework web
- **MySQL2** - Controlador de MySQL
- **Swagger** - Documentación de API
- **CORS** - Manejo de CORS

## Licencia

MIT
