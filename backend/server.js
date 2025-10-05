const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('../frontend'));

// Rutas
app.use('/api', taskRoutes);

// Ruta principal sirve el frontend
app.get('/', (req, res) => {
    res.sendFile('index.html', { root: '../frontend' });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor To-do-listo corriendo en http://localhost:${PORT}`);
});

module.exports = app;