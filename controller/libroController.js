const db = require('../config/db');

// Obtener todos los libros
const obtenerLibros = (req, res) => {
    const query = 'SELECT * FROM libros';
    
    db.query(query, (error, results) => {
        if (error) {
            return res.status(500).json({ error: 'Error al obtener libros' });
        }
        res.json(results);
    });
};

// Obtener un libro por ID
const obtenerLibroPorId = (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM libros WHERE id = ?';
    
    db.query(query, [id], (error, results) => {
        if (error) {
            return res.status(500).json({ error: 'Error al obtener el libro' });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: 'Libro no encontrado' });
        }
        res.json(results[0]);
    });
};

// Crear un nuevo libro
const crearLibro = (req, res) => {
    const { titulo, autor, numpaginas, categoria } = req.body;
    
    if (!titulo || !autor) {
        return res.status(400).json({ error: 'Título y autor son obligatorios' });
    }
    
    const query = 'INSERT INTO libros (titulo, autor, numpaginas, categoria) VALUES (?, ?, ?, ?)';
    
    db.query(query, [titulo, autor, numpaginas, categoria], (error, results) => {
        if (error) {
            return res.status(500).json({ error: 'Error al crear el libro' });
        }
        res.status(201).json({ 
            id: results.insertId, 
            mensaje: 'Libro creado exitosamente' 
        });
    });
};

// Actualizar un libro
const actualizarLibro = (req, res) => {
    const { id } = req.params;
    const { titulo, autor, numpaginas, categoria } = req.body;
    
    const query = 'UPDATE libros SET titulo = ?, autor = ?, numpaginas = ?, categoria = ? WHERE id = ?';
    
    db.query(query, [titulo, autor, numpaginas, categoria, id], (error, results) => {
        if (error) {
            return res.status(500).json({ error: 'Error al actualizar el libro' });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ error: 'Libro no encontrado' });
        }
        res.json({ mensaje: 'Libro actualizado exitosamente' });
    });
};

// Eliminar un libro
const eliminarLibro = (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM libros WHERE id = ?';
    
    db.query(query, [id], (error, results) => {
        if (error) {
            return res.status(500).json({ error: 'Error al eliminar el libro' });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ error: 'Libro no encontrado' });
        }
        res.json({ mensaje: 'Libro eliminado exitosamente' });
    });
};

module.exports = {
    obtenerLibros,
    obtenerLibroPorId,
    crearLibro,
    actualizarLibro,
    eliminarLibro
};