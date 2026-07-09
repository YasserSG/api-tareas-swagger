const pool = require('../config/db');

// Obtener todas las tareas
exports.getTareas = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [tareas] = await connection.query('SELECT * FROM tareas ORDER BY creado_en DESC');
    connection.release();
    
    res.json({
      success: true,
      data: tareas
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener tareas',
      error: error.message
    });
  }
};

// Obtener una tarea por ID
exports.getTareaById = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    const [tareas] = await connection.query('SELECT * FROM tareas WHERE id = ?', [id]);
    connection.release();
    
    if (tareas.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Tarea no encontrada'
      });
    }
    
    res.json({
      success: true,
      data: tareas[0]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener la tarea',
      error: error.message
    });
  }
};

// Crear una nueva tarea
exports.createTarea = async (req, res) => {
  try {
    const { titulo, descripcion, estado } = req.body;
    
    if (!titulo) {
      return res.status(400).json({
        success: false,
        message: 'El título es requerido'
      });
    }
    
    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'INSERT INTO tareas (titulo, descripcion, estado) VALUES (?, ?, ?)',
      [titulo, descripcion || '', estado || 'pendiente']
    );
    connection.release();
    
    res.status(201).json({
      success: true,
      message: 'Tarea creada exitosamente',
      data: {
        id: result.insertId,
        titulo,
        descripcion,
        estado: estado || 'pendiente'
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al crear la tarea',
      error: error.message
    });
  }
};

// Actualizar una tarea
exports.updateTarea = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, descripcion, estado } = req.body;
    
    const connection = await pool.getConnection();
    
    // Verificar si existe
    const [tareas] = await connection.query('SELECT * FROM tareas WHERE id = ?', [id]);
    if (tareas.length === 0) {
      connection.release();
      return res.status(404).json({
        success: false,
        message: 'Tarea no encontrada'
      });
    }
    
    // Actualizar
    await connection.query(
      'UPDATE tareas SET titulo = ?, descripcion = ?, estado = ? WHERE id = ?',
      [titulo || tareas[0].titulo, descripcion || tareas[0].descripcion, estado || tareas[0].estado, id]
    );
    connection.release();
    
    res.json({
      success: true,
      message: 'Tarea actualizada exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al actualizar la tarea',
      error: error.message
    });
  }
};

// Eliminar una tarea
exports.deleteTarea = async (req, res) => {
  try {
    const { id } = req.params;
    
    const connection = await pool.getConnection();
    const [result] = await connection.query('DELETE FROM tareas WHERE id = ?', [id]);
    connection.release();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Tarea no encontrada'
      });
    }
    
    res.json({
      success: true,
      message: 'Tarea eliminada exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al eliminar la tarea',
      error: error.message
    });
  }
};

// Actualizar solo el estado
exports.updateEstado = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;
    
    if (!['pendiente', 'en_progreso', 'completada'].includes(estado)) {
      return res.status(400).json({
        success: false,
        message: 'Estado inválido. Usa: pendiente, en_progreso o completada'
      });
    }
    
    const connection = await pool.getConnection();
    const [result] = await connection.query('UPDATE tareas SET estado = ? WHERE id = ?', [estado, id]);
    connection.release();
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Tarea no encontrada'
      });
    }
    
    res.json({
      success: true,
      message: 'Estado actualizado exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al actualizar estado',
      error: error.message
    });
  }
};
