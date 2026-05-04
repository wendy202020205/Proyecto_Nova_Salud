import { useState, useEffect } from 'react';
import productService from '../../services/productService';

const ProductSearch = ({ onAddToCart }) => {
  const [search, setSearch] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (search.length >= 2) {
        loadProducts();
      } else {
        setProducts([]);
      }
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [search]);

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

  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Buscar producto (mínimo 2 caracteres)..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: '100%', padding: '10px', fontSize: '16px' }}
      />
      {loading && <p>Cargando...</p>}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '10px' }}>
        {products.map(p => (
          <div key={p.id} style={{ border: '1px solid #ccc', padding: '10px', width: '200px' }}>
            <strong>{p.name}</strong><br />
            Precio: ${p.price}<br />
            Stock: {p.stock}<br />
            <button onClick={() => onAddToCart(p)} disabled={p.stock === 0}>
              Agregar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductSearch;