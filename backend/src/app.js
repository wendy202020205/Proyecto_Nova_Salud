const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const saleRoutes = require('./routes/saleRoutes');
const statsRoutes = require('./routes/statsRoutes');

const app = express();

// 🔹 Middlewares globales
app.use(cors({
  origin: 'http://localhost:5173', // frontend
  credentials: true
}));
app.use(express.json());

// 🔹 Ruta raíz
app.get('/', (req, res) => {
  res.send('API funcionando 🚀');
});

// 🔹 Health check (útil para pruebas)
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

// 🔹 Rutas principales
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/sales', saleRoutes);
app.use('/api/stats', statsRoutes);

// 🔹 Manejo de rutas no encontradas (404)
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// 🔹 Middleware de errores (SIEMPRE al final)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Error interno del servidor'
  });
});

module.exports = app;