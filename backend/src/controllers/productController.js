const productModel = require('../models/productModel');

// Obtener todos (con search query)
const getProducts = async (req, res, next) => {
  try {
    const { search } = req.query;
    const products = await productModel.getAll(search);
    res.json(products);
  } catch (err) {
    next(err);
  }
};

// Obtener uno
const getProductById = async (req, res, next) => {
  try {
    const product = await productModel.getById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

// Crear producto (solo admin)
const createProduct = async (req, res, next) => {
  try {
    const { name, price, stock, category, expiry_date, min_stock_alert } = req.body;
    if (!name || price === undefined || stock === undefined || !expiry_date) {
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }
    const newProduct = await productModel.create(req.body);
    res.status(201).json(newProduct);
  } catch (err) {
    next(err);
  }
};

// Actualizar producto (solo admin)
const updateProduct = async (req, res, next) => {
  try {
    const updated = await productModel.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// Eliminar producto (solo admin, stock 0)
const deleteProduct = async (req, res, next) => {
  try {
    await productModel.remove(req.params.id);
    res.status(204).send();
  } catch (err) {
    if (err.message.includes('no se puede eliminar')) return res.status(409).json({ error: err.message });
    next(err);
  }
};

// Alertas: bajo stock
const lowStockAlerts = async (req, res, next) => {
  try {
    const alerts = await productModel.getLowStock();
    res.json(alerts);
  } catch (err) {
    next(err);
  }
};

// Alertas: próximos a vencer
const expiringAlerts = async (req, res, next) => {
  try {
    const alerts = await productModel.getExpiringSoon(30);
    res.json(alerts);
  } catch (err) {
    next(err);
  }
};

// Alertas: críticos (ambos criterios)
const criticalAlerts = async (req, res, next) => {
  try {
    const alerts = await productModel.getCritical();
    res.json(alerts);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  lowStockAlerts,
  expiringAlerts,
  criticalAlerts
};