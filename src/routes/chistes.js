const express = require('express');
const router = express.Router();
const {
  obtenerTodos,
  obtenerRandom,
  obtenerPorId,
  obtenerPorCategoria,
} = require('../controllers/chistes');

router.get('/', obtenerTodos);
router.get('/random', obtenerRandom);
router.get('/categoria/:categoria', obtenerPorCategoria);
router.get('/:id', obtenerPorId);

module.exports = router;
