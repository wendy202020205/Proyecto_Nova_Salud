import { useState, useEffect } from 'react';
import saleService from '../services/saleService';
import { exportToExcel, exportToPDF } from '../utils/exportUtils'; // ✅ importar

const SalesPage = () => {
  const [sales, setSales] = useState([]);
  const [selectedSale, setSelectedSale] = useState(null);
  const [details, setDetails] = useState([]);

  useEffect(() => {
    loadSales();
  }, []);

  const loadSales = async () => {
    const data = await saleService.getSalesHistory();
    setSales(data);
  };

  const viewDetails = async (saleId) => {
    const det = await saleService.getSaleDetail(saleId);
    setDetails(det);
    setSelectedSale(saleId);
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Historial de Ventas</h1>

      {/* 🔽 BOTONES DE EXPORTACIÓN */}
      <div className="mb-4">
        <button
          onClick={() => exportToExcel(sales, 'ventas_nova')}
          className="bg-green-500 text-white px-3 py-1 rounded mr-2 hover:bg-green-600"
        >
          Exportar Excel
        </button>

        <button
          onClick={() =>
            exportToPDF(
              sales,
              ['id', 'sale_date', 'total_amount', 'user_name'],
              'Historial_Ventas'
            )
          }
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Exportar PDF
        </button>
      </div>

      {/* 📊 TABLA */}
      <table className="w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Fecha</th>
            <th className="p-2 border">Total</th>
            <th className="p-2 border">Vendedor</th>
            <th className="p-2 border"></th>
          </tr>
        </thead>

        <tbody>
          {sales.map(s => (
            <tr key={s.id} className="hover:bg-gray-50">
              <td className="p-2 border">{s.id}</td>
              <td className="p-2 border">
                {new Date(s.sale_date).toLocaleString()}
              </td>
              <td className="p-2 border">${s.total_amount}</td>
              <td className="p-2 border">{s.user_name}</td>
              <td className="p-2 border">
                <button
                  onClick={() => viewDetails(s.id)}
                  className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                >
                  Detalle
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 📄 DETALLE */}
      {selectedSale && (
        <div className="mt-6">
          <h3 className="font-semibold mb-2">
            Detalle venta #{selectedSale}
          </h3>

          <table className="border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Producto</th>
                <th className="p-2 border">Cantidad</th>
                <th className="p-2 border">Precio unit.</th>
                <th className="p-2 border">Subtotal</th>
              </tr>
            </thead>

            <tbody>
              {details.map(d => (
                <tr key={d.id}>
                  <td className="p-2 border">{d.product_name}</td>
                  <td className="p-2 border">{d.quantity}</td>
                  <td className="p-2 border">${d.unit_price}</td>
                  <td className="p-2 border">${d.subtotal}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <button
            onClick={() => setSelectedSale(null)}
            className="mt-3 bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600"
          >
            Cerrar
          </button>
        </div>
      )}
    </div>
  );
};

export default SalesPage;