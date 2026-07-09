-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS tareas_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Usar la base de datos
USE tareas_db;

-- Crear la tabla tareas
CREATE TABLE IF NOT EXISTS tareas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(150) NOT NULL,
  descripcion TEXT,
  estado ENUM('pendiente', 'en_progreso', 'completada') DEFAULT 'pendiente',
  creado_en DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Insertar tareas de prueba
INSERT INTO tareas (titulo, descripcion, estado) VALUES
('Diseñar API REST', 'Crear endpoints para gestión de tareas', 'completada'),
('Configurar Swagger', 'Documentar API con Swagger UI', 'en_progreso'),
('Testing', 'Crear pruebas unitarias', 'pendiente'),
('Despliegue', 'Preparar para producción', 'pendiente'),
('Optimización', 'Mejorar rendimiento de consultas', 'pendiente');
