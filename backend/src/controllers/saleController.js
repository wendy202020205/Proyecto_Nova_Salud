const saleModel = require('../models/saleModel');

// Registrar una venta
const createSale = async (req, res, next) => {
  try {
    const { items } = req.body;
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'El carrito no puede estar vacío' });
    }
    // Validar cada item tenga productId y quantity > 0
    for (const item of items) {
      if (!item.productId || !item.quantity || item.quantity <= 0) {
        return res.status(400).json({ error: 'Formato de items inválido' });
      }
    }
    const sale = await saleModel.createSale(req.user.id, items);
    res.status(201).json({ success: true, sale });
  } catch (err) {
    if (err.message.includes('Stock insuficiente')) {
      return res.status(409).json({ error: err.message });
    }
    if (err.message.includes('no existe')) {
      return res.status(404).json({ error: err.message });
    }
    next(err);
  }
};

// Obtener historial
const getSalesHistory = async (req, res, next) => {
  try {
    const sales = await saleModel.getSales(req.user.id, req.user.role);
    res.json(sales);
  } catch (err) {
    next(err);
  }
};

// Obtener detalle de una venta
const getSaleDetail = async (req, res, next) => {
  try {
    const details = await saleModel.getSaleDetails(req.params.id, req.user.id, req.user.role);
    res.json(details);
  } catch (err) {
    if (err.message === 'Acceso denegado a esta venta') {
      return res.status(403).json({ error: err.message });
    }
    next(err);
  }
};

module.exports = { createSale, getSalesHistory, getSaleDetail };