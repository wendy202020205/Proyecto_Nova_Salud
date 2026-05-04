import { useState, useEffect } from 'react';
import productService from '../../services/productService';

const ProductList = ({ onEdit, refresh }) => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await productService.getProducts(search);
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [search, refresh]);

  const handleDelete = async (product) => {
    if (product.stock > 0) {
      alert('❌ No puedes eliminar este producto porque aún tiene stock disponible.');
      return;
    }

    if (!confirm('¿Estás seguro de eliminar este producto? Esta acción no se puede deshacer.')) return;

    try {
      await productService.deleteProduct(product.id);
      loadProducts();
    } catch (err) {
      alert(err.response?.data?.error || 'Error al eliminar');
    }
  };

  return (
    <div className="p-4">

      {/* 🔍 Buscador */}
      <input
        type="text"
        placeholder="Buscar producto..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {/* ⏳ Loading */}
      {loading && <p className="text-gray-500">Cargando...</p>}

      {/* 📦 Tabla */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
          
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border">Nombre</th>
              <th className="px-4 py-2 border">Precio</th>
              <th className="px-4 py-2 border">Stock</th>
              <th className="px-4 py-2 border">Vence</th>
              <th className="px-4 py-2 border">MinStock</th>
              <th className="px-4 py-2 border">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {products.map(p => (
              <tr
                key={p.id}
                className={
                  p.stock <= p.min_stock_alert
                    ? 'bg-red-50'
                    : 'hover:bg-gray-50'
                }
              >
                <td className="px-4 py-2 border">{p.name}</td>
                <td className="px-4 py-2 border">${p.price}</td>
                <td className="px-4 py-2 border">{p.stock}</td>
                <td className="px-4 py-2 border">
                  {new Date(p.expiry_date).toLocaleDateString()}
                </td>
                <td className="px-4 py-2 border">{p.min_stock_alert}</td>

                <td className="px-4 py-2 border flex gap-2">
                  {/* ✏️ Editar */}
                  <button
                    onClick={() => onEdit(p)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  >
                    Editar
                  </button>

                  {/* 🗑 Eliminar */}
                  <button
                    onClick={() => handleDelete(p)}
                    disabled={p.stock > 0}
                    className={`px-3 py-1 rounded text-white ${
                      p.stock > 0
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-red-500 hover:bg-red-600'
                    }`}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default ProductList;