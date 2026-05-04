import { useState, useEffect } from 'react';
import productService from '../../services/productService';

const AlertsPanel = () => {
  const [lowStock, setLowStock] = useState([]);
  const [expiring, setExpiring] = useState([]);
  const [critical, setCritical] = useState([]);

  const loadAlerts = async () => {
    const [low, exp, crit] = await Promise.all([
      productService.getLowStockAlerts(),
      productService.getExpiringAlerts(),
      productService.getCriticalAlerts()
    ]);
    setLowStock(low);
    setExpiring(exp);
    setCritical(crit);
  };

  useEffect(() => {
    loadAlerts();
  }, []);

  return (
    <div style={{ margin: '20px 0' }}>
      <h3>Alertas de Inventario</h3>
      {critical.length > 0 && (
        <div style={{ backgroundColor: '#ffcccc', padding: '10px', marginBottom: '10px' }}>
          <strong>⚠️ Productos críticos (bajo stock o próximos a vencer):</strong>
          <ul>{critical.map(p => <li key={p.id}>{p.name} - Stock: {p.stock} - Vence: {p.expiry_date}</li>)}</ul>
        </div>
      )}
      <div style={{ display: 'flex', gap: '20px' }}>
        <div style={{ flex: 1, background: '#fff3e0', padding: '10px' }}>
          <strong>📦 Bajo stock:</strong>
          <ul>{lowStock.map(p => <li key={p.id}>{p.name} (stock {p.stock} ≤ {p.min_stock_alert})</li>)}</ul>
        </div>
        <div style={{ flex: 1, background: '#e0f0ff', padding: '10px' }}>
          <strong>⏳ Próximos a vencer (30 días):</strong>
          <ul>{expiring.map(p => <li key={p.id}>{p.name} - vence {p.expiry_date}</li>)}</ul>
        </div>
      </div>
    </div>
  );
};

export default AlertsPanel;