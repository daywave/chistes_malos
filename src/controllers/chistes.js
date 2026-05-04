const chistes = require('../data/chistes.json');

const obtenerTodos = (req, res) => {
  res.json({ total: chistes.length, chistes });
};

const obtenerRandom = (req, res) => {
  const index = Math.floor(Math.random() * chistes.length);
  res.json(chistes[index]);
};

const obtenerPorId = (req, res) => {
  const id = parseInt(req.params.id);
  const chiste = chistes.find((c) => c.id === id);
  if (!chiste) {
    return res.status(404).json({ error: 'Chiste no encontrado' });
  }
  res.json(chiste);
};

const obtenerPorCategoria = (req, res) => {
  const { categoria } = req.params;
  const resultado = chistes.filter((c) => c.categoria === categoria);
  if (resultado.length === 0) {
    return res.status(404).json({ error: `No hay chistes en la categoría "${categoria}"` });
  }
  res.json({ total: resultado.length, chistes: resultado });
};

module.exports = { obtenerTodos, obtenerRandom, obtenerPorId, obtenerPorCategoria };
