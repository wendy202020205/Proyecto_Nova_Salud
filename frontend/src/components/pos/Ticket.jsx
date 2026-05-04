// components/pos/Ticket.jsx
import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print'; // npm install react-to-print

const Ticket = ({ sale, items, onClose }) => {
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg max-w-sm w-full">
        <div ref={componentRef} className="p-4">
          <h2 className="text-xl font-bold text-center">Nova Salud</h2>
          <p className="text-center">Ticket de venta #{sale.id}</p>
          <hr className="my-2" />
          <p>Fecha: {new Date(sale.sale_date).toLocaleString()}</p>
          <p>Vendedor: {sale.user_name}</p>
          <table className="w-full text-sm my-2">
            <thead><tr><th>Producto</th><th>Cant</th><th>Precio</th><th>Subtotal</th></tr></thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id}>
                  <td>{item.product_name}</td>
                  <td>{item.quantity}</td>
                  <td>${item.unit_price}</td>
                  <td>${item.subtotal}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <hr />
          <p className="font-bold">Total: ${sale.total_amount}</p>
          <p className="text-center text-xs mt-4">¡Gracias por su compra!</p>
        </div>
        <div className="flex justify-between mt-4">
          <button onClick={handlePrint} className="bg-blue-500 text-white px-4 py-2 rounded">Imprimir</button>
          <button onClick={onClose} className="bg-gray-300 px-4 py-2 rounded">Cerrar</button>
        </div>
      </div>
    </div>
  );
};

export default Ticket;