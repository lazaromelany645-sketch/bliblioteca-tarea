const express = require('express');
const cors = require('cors');
require('dotenv').config();

const libroRoutes = require('./routes/libroRoutes');

const app = express();
const PORT = process.env.SERVER_PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/libros', libroRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ mensaje: 'API de Biblioteca funcionando' });
});

// Manejo de rutas no encontradas (404)
app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
