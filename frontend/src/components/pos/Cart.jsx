const Cart = ({ items, onRemove, onCheckout, onUpdateQuantity }) => {
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', marginTop: '20px' }}>
      <h3>Carrito de compras</h3>
      {items.length === 0 && <p>Carrito vacío</p>}
      <table style={{ width: '100%' }}>
        <thead>
          <tr><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th><th></th></tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>${item.price}</td>
              <td>
                <button onClick={() => onUpdateQuantity(item.id, -1)} disabled={item.quantity === 1}>-</button>
                {item.quantity}
                <button onClick={() => onUpdateQuantity(item.id, 1)}>+</button>
              </td>
              <td>${(item.price * item.quantity).toFixed(2)}</td>
              <td><button onClick={() => onRemove(item.id)}>Eliminar</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <hr />
      <h4>Total: ${total.toFixed(2)}</h4>
      <button
        onClick={onCheckout}
        className="mt-4 w-full bg-green-600 text-white py-2 rounded text-lg hover:bg-green-700"
      >
        💳 Pagar
      </button>
      </div>
  );
};

export default Cart;