import api from './api';

const getProducts = async (search = '') => {
  const res = await api.get('/products', { params: { search } });
  return res.data;
};

const getProductById = async (id) => {
  const res = await api.get(`/products/${id}`);
  return res.data;
};

const createProduct = async (product) => {
  const res = await api.post('/products', product);
  return res.data;
};

const updateProduct = async (id, product) => {
  const res = await api.put(`/products/${id}`, product);
  return res.data;
};

const deleteProduct = async (id) => {
  await api.delete(`/products/${id}`);
};

const getLowStockAlerts = async () => {
  const res = await api.get('/products/alerts/low-stock');
  return res.data;
};

const getExpiringAlerts = async () => {
  const res = await api.get('/products/alerts/expiring');
  return res.data;
};

const getCriticalAlerts = async () => {
  const res = await api.get('/products/alerts/critical');
  return res.data;
};

export default {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getLowStockAlerts,
  getExpiringAlerts,
  getCriticalAlerts
};