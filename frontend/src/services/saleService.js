import api from './api';

const createSale = async (items) => {
  const res = await api.post('/sales', { items });
  return res.data.sale;
};

const getSalesHistory = async () => {
  const res = await api.get('/sales');
  return res.data;
};

const getSaleDetail = async (saleId) => {
  const res = await api.get(`/sales/${saleId}`);
  return res.data;
};

export default { createSale, getSalesHistory, getSaleDetail };