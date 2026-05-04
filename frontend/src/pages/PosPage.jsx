import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import ProductSearch from '../components/pos/ProductSearch';
import Cart from '../components/pos/Cart';
import saleService from '../services/saleService';

const PosPage = () => {
  const { user } = useAuth();

  const [cart, setCart] = useState([]);

  const [showTicket, setShowTicket] = useState(false);
  const [lastSale, setLastSale] = useState(null);
  const [lastItems, setLastItems] = useState([]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCart(prev =>
      prev.map(item => {
        if (item.id === productId) {
          const newQuantity = item.quantity + delta;
          if (newQuantity <= 0) return null;
          return { ...item, quantity: newQuantity };
        }
        return item;
      }).filter(Boolean)
    );
  };

  const handleCheckout = async () => {
    const items = cart.map(({ id, quantity }) => ({
      productId: id,
      quantity
    }));

    try {
      const sale = await saleService.createSale(items);
      const details = await saleService.getSaleDetail(sale.saleId);

      setLastSale({
        ...sale,
        id: sale.saleId,
        total_amount: sale.total,
        user_name: user?.name
      });

      setLastItems(details);
      setShowTicket(true);
      setCart([]);

    } catch (err) {
      alert(err.response?.data?.error || 'Error al procesar venta');
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      
      <h1 className="text-2xl font-bold mb-6">
        Punto de Venta - Nova Salud
      </h1>

      {/* 🔥 LAYOUT EN COLUMNAS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* 🔍 PRODUCTOS */}
        <div className="md:col-span-2">
          <ProductSearch onAddToCart={addToCart} />
        </div>

        {/* 🛒 CARRITO (FIJO) */}
        <div className="md:col-span-1 sticky top-4 h-fit">
          <Cart
            items={cart}
            onRemove={removeFromCart}
            onUpdateQuantity={updateQuantity}
            onCheckout={handleCheckout}
          />
        </div>

      </div>

      {/* 🧾 TICKET */}
      {showTicket && lastSale && (
        <div className="mt-6 p-4 border rounded shadow bg-white max-w-md mx-auto">

          <h2 className="text-center font-bold text-lg mb-2">
            🧾 Nova Salud
          </h2>

          <p><strong>ID:</strong> {lastSale.id}</p>
          <p><strong>Vendedor:</strong> {lastSale.user_name || '—'}</p>
          <p><strong>Total:</strong> ${lastSale.total_amount}</p>

          <hr className="my-2" />

          <ul className="text-sm">
            {lastItems.map(item => (
              <li key={item.id} className="flex justify-between">
                <span>{item.product_name} x{item.quantity}</span>
                <span>${item.subtotal}</span>
              </li>
            ))}
          </ul>

          <hr className="my-2" />

          <div className="flex gap-2 mt-3">
            <button
              onClick={() => window.print()}
              className="flex-1 bg-blue-500 text-white py-1 rounded hover:bg-blue-600"
            >
              🖨 Imprimir
            </button>

            <button
              onClick={() => setShowTicket(false)}
              className="flex-1 bg-gray-500 text-white py-1 rounded hover:bg-gray-600"
            >
              Cerrar
            </button>
          </div>

        </div>
      )}
    </div>
  );
};

export default PosPage;