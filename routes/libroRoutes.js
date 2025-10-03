const express = require('express');
const router = express.Router();
const {
    obtenerLibros,
    obtenerLibroPorId,
    crearLibro,
    actualizarLibro,
    eliminarLibro
} = require('../controller/libroController');

// Rutas para libros
router.get('/', obtenerLibros);
router.get('/:id', obtenerLibroPorId);
router.post('/', crearLibro);
router.put('/:id', actualizarLibro);
router.delete('/:id', eliminarLibro);

module.exports = router;