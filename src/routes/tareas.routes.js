const express = require('express');
const router = express.Router();
const tareasController = require('../controllers/tareas.controller');

/**
 * @swagger
 * /api/tareas:
 *   get:
 *     summary: Obtener todas las tareas
 *     tags: [Tareas]
 *     responses:
 *       200:
 *         description: Lista de tareas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Tarea'
 */
router.get('/', tareasController.getTareas);

/**
 * @swagger
 * /api/tareas/{id}:
 *   get:
 *     summary: Obtener una tarea por ID
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la tarea
 *     responses:
 *       200:
 *         description: Tarea encontrada
 *       404:
 *         description: Tarea no encontrada
 */
router.get('/:id', tareasController.getTareaById);

/**
 * @swagger
 * /api/tareas:
 *   post:
 *     summary: Crear una nueva tarea
 *     tags: [Tareas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *                 example: "Mi primera tarea"
 *               descripcion:
 *                 type: string
 *                 example: "Descripción de la tarea"
 *               estado:
 *                 type: string
 *                 enum: [pendiente, en_progreso, completada]
 *                 example: "pendiente"
 *     responses:
 *       201:
 *         description: Tarea creada exitosamente
 */
router.post('/', tareasController.createTarea);

/**
 * @swagger
 * /api/tareas/{id}:
 *   put:
 *     summary: Actualizar una tarea
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *               descripcion:
 *                 type: string
 *               estado:
 *                 type: string
 *                 enum: [pendiente, en_progreso, completada]
 *     responses:
 *       200:
 *         description: Tarea actualizada exitosamente
 */
router.put('/:id', tareasController.updateTarea);

/**
 * @swagger
 * /api/tareas/{id}:
 *   delete:
 *     summary: Eliminar una tarea
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tarea eliminada exitosamente
 */
router.delete('/:id', tareasController.deleteTarea);

/**
 * @swagger
 * /api/tareas/{id}/estado:
 *   patch:
 *     summary: Actualizar solo el estado de una tarea
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la tarea
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               estado:
 *                 type: string
 *                 enum: [pendiente, en_progreso, completada]
 *                 example: "completada"
 *     responses:
 *       200:
 *         description: Estado actualizado exitosamente
 *       404:
 *         description: Tarea no encontrada
 *       400:
 *         description: Estado inválido
 */
router.patch('/:id/estado', tareasController.updateEstado);

module.exports = router;
