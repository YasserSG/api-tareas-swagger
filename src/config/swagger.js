const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Tareas',
      version: '1.0.0',
      description: 'API REST para gestión de tareas'
    },
    servers: [
      {
        url: 'http://localhost:4000',
        description: 'Servidor de desarrollo'
      }
    ],
    components: {
      schemas: {
        Tarea: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
              description: 'ID único de la tarea'
            },
            titulo: {
              type: 'string',
              description: 'Título de la tarea'
            },
            descripcion: {
              type: 'string',
              description: 'Descripción detallada'
            },
            estado: {
              type: 'string',
              enum: ['pendiente', 'en_progreso', 'completada'],
              description: 'Estado de la tarea'
            },
            creado_en: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de creación'
            }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
