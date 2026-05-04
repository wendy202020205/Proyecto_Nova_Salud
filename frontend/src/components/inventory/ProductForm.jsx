import { useState, useEffect } from 'react';

const ProductForm = ({ initialData, onSubmit, onCancel }) => {
  const [form, setForm] = useState({
    name: '',
    price: 0,
    stock: 0,
    category: '',
    expiry_date: '',
    min_stock_alert: 5
  });

  useEffect(() => {
    if (initialData) setForm(initialData);
  }, [initialData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px' }}>
      <h3>{initialData ? 'Editar Producto' : 'Nuevo Producto'}</h3>
      <input name="name" placeholder="Nombre" value={form.name} onChange={handleChange} required /><br />
      <input name="price" type="number" step="0.01" placeholder="Precio" value={form.price} onChange={handleChange} required /><br />
      <input name="stock" type="number" placeholder="Stock" value={form.stock} onChange={handleChange} required /><br />
      <input name="category" placeholder="Categoría" value={form.category} onChange={handleChange} /><br />
      <input name="expiry_date" type="date" value={form.expiry_date} onChange={handleChange} required /><br />
      <input name="min_stock_alert" type="number" placeholder="Alerta stock mínimo" value={form.min_stock_alert} onChange={handleChange} /><br />
      <button type="submit">Guardar</button>
      <button type="button" onClick={onCancel}>Cancelar</button>
    </form>
  );
};

export default ProductForm;