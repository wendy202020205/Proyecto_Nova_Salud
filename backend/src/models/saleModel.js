const db = require('../utils/db');

// Crear venta con transacción
const createSale = async (userId, items) => {
  const client = await db.connect();
  try {
    await client.query('BEGIN');

    let total = 0;
    const saleItemsData = [];

    // Validar stock y calcular total
    for (const item of items) {
      const productRes = await client.query(
        'SELECT id, price, stock FROM products WHERE id = $1 FOR UPDATE',
        [item.productId]
      );
      if (productRes.rows.length === 0) {
        throw new Error(`Producto con id ${item.productId} no existe`);
      }
      const product = productRes.rows[0];
      if (product.stock < item.quantity) {
        throw new Error(`Stock insuficiente para producto ID ${item.productId}`);
      }
      const subtotal = product.price * item.quantity;
      total += subtotal;
      saleItemsData.push({
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: parseFloat(product.price),
        subtotal
      });
    }

    // Insertar cabecera
    const saleRes = await client.query(
      `INSERT INTO sales (user_id, total_amount)
       VALUES ($1, $2) RETURNING id`,
      [userId, total]
    );
    const saleId = saleRes.rows[0].id;

    // Insertar items y actualizar stock
    for (const item of saleItemsData) {
      await client.query(
        `INSERT INTO sale_items (sale_id, product_id, quantity, unit_price, subtotal)
         VALUES ($1, $2, $3, $4, $5)`,
        [saleId, item.productId, item.quantity, item.unitPrice, item.subtotal]
      );
      await client.query(
        `UPDATE products SET stock = stock - $1 WHERE id = $2`,
        [item.quantity, item.productId]
      );
    }

    await client.query('COMMIT');
    return { saleId, total };
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
};

// Obtener historial de ventas (todas si admin, solo del usuario si seller)
const getSales = async (userId, role) => {
  let query = `
    SELECT s.id, s.total_amount, s.sale_date, u.name as user_name
    FROM sales s
    JOIN users u ON s.user_id = u.id
  `;
  const params = [];
  if (role === 'seller') {
    query += ' WHERE s.user_id = $1';
    params.push(userId);
  }
  query += ' ORDER BY s.sale_date DESC';
  const result = await db.query(query, params);
  return result.rows;
};

// Obtener detalles de una venta específica
const getSaleDetails = async (saleId, userId, role) => {
  let query = `
    SELECT si.id, si.quantity, si.unit_price, si.subtotal, p.name as product_name
    FROM sale_items si
    JOIN products p ON si.product_id = p.id
    WHERE si.sale_id = $1
  `;
  const params = [saleId];
  
  if (role === 'seller') {
    // Verificar que la venta pertenezca al usuario
    const checkQuery = `SELECT user_id FROM sales WHERE id = $1`;
    const checkRes = await db.query(checkQuery, [saleId]);
    if (checkRes.rows.length === 0 || checkRes.rows[0].user_id !== userId) {
      throw new Error('Acceso denegado a esta venta');
    }
  }
  
  const result = await db.query(query, params);
  return result.rows;
};

module.exports = { createSale, getSales, getSaleDetails };