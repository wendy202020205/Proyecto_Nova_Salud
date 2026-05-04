import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer
} from 'recharts';
import api from '../services/api';

const DashboardPage = () => {
  const { user, logout } = useAuth();

  const [dailySales, setDailySales] = useState([]);
  const [topProducts, setTopProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const salesRes = await api.get('/stats/daily-sales');
        const productsRes = await api.get('/stats/top-products');

        setDailySales(salesRes.data);
        setTopProducts(productsRes.data);
      } catch (error) {
        console.error('Error cargando estadísticas:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      {/* 🔝 NAVBAR */}
      <nav
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '10px 20px',
          backgroundColor: '#f5f5f5',
          borderBottom: '1px solid #ccc'
        }}
      >
        <div style={{ display: 'flex', gap: '15px' }}>
          <Link to="/">Dashboard</Link>
          <Link to="/inventory">Inventario</Link>
          <Link to="/pos">Punto de Venta</Link>
          <Link to="/sales">Ventas</Link>
        </div>

        <button onClick={logout}>Cerrar sesión</button>
      </nav>

      {/* 📊 CONTENIDO */}
      <div className="p-6">

        <h1 className="text-2xl font-bold mb-2">
          Bienvenido, {user?.name}
        </h1>
        <p className="mb-6 text-gray-600">
          Rol: {user?.role}
        </p>

        {/* 🔗 ACCESO RÁPIDO */}
        <Link to="/inventory">
          <button className="mb-6 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Ir al Inventario
          </button>
        </Link>

        {/* 📈 GRÁFICOS */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* 📉 Ventas */}
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-xl font-semibold mb-4">
              Ventas últimos 7 días
            </h2>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailySales}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="#3b82f6"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* 📦 Top productos */}
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-xl font-semibold mb-4">
              Top 5 productos más vendidos
            </h2>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topProducts}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="total_sold"
                  fill="#10b981"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>
      </div>
    </>
  );
};

export default DashboardPage;