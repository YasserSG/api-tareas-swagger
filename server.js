const app = require('./src/app');
require('dotenv').config();

const PORT = process.env.SERVER_PORT || 4000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
  console.log(`📚 Swagger disponible en http://localhost:${PORT}/api-docs`);
});
