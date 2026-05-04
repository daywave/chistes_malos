require('dotenv').config();
const express = require('express');
const cors = require('cors');
const chistesRoutes = require('./routes/chistes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    nombre: 'API Vacilada',
    descripcion: 'API de chistes malos en español',
    endpoints: {
      todos: 'GET /chistes',
      random: 'GET /chistes/random',
      porId: 'GET /chistes/:id',
      porCategoria: 'GET /chistes/categoria/:categoria',
    },
    categorias: [
      'animales', 'idiomas', 'objetos', 'escuela', 'colmos',
      'comida', 'numeros', 'mama', 'astronomia', 'doctor',
      'ciencia', 'absurdo',
    ],
  });
});

app.use('/chistes', chistesRoutes);

app.listen(PORT, () => {
  console.log(`API Vacilada corriendo en http://localhost:${PORT}`);
});
