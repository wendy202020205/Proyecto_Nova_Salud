import { useState } from 'react';
import ProductList from '../components/inventory/ProductList';
import ProductForm from '../components/inventory/ProductForm';
import AlertsPanel from '../components/inventory/AlertsPanel';
import productService from '../services/productService';
import { useAuth } from '../context/AuthContext';

const InventoryPage = () => {
  const { user } = useAuth();
  const [editingProduct, setEditingProduct] = useState(null);
  const [refresh, setRefresh] = useState(0);

  const handleSubmit = async (productData) => {
    try {
      if (editingProduct) {
        await productService.updateProduct(editingProduct.id, productData);
      } else {
        await productService.createProduct(productData);
      }
      setEditingProduct(null);
      setRefresh(prev => prev + 1);
    } catch (err) {
      alert(err.response?.data?.error || 'Error al guardar');
    }
  };

  const isAdmin = user?.role === 'admin';

  return (
    <div>
      <h1>Inventario</h1>
      <AlertsPanel />
      {isAdmin && (
        <ProductForm
          initialData={editingProduct}
          onSubmit={handleSubmit}
          onCancel={() => setEditingProduct(null)}
        />
      )}
      <ProductList onEdit={isAdmin ? setEditingProduct : null} refresh={refresh} />
    </div>
  );
};

export default InventoryPage;