const db = require('../utils/db');

// Obtener todos los productos (con opción de búsqueda)
const getAll = async (search = '') => {
  let query = 'SELECT * FROM products';
  const params = [];
  if (search) {
    query += ' WHERE name ILIKE $1 ORDER BY name';
    params.push(`%${search}%`);
  } else {
    query += ' ORDER BY name';
  }
  const result = await db.query(query, params);
  return result.rows;
};

// Obtener producto por ID
const getById = async (id) => {
  const result = await db.query('SELECT * FROM products WHERE id = $1', [id]);
  return result.rows[0];
};

// Crear producto
const create = async (product) => {
  const { name, price, stock, category, expiry_date, min_stock_alert } = product;
  const result = await db.query(
    `INSERT INTO products (name, price, stock, category, expiry_date, min_stock_alert)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [name, price, stock, category, expiry_date, min_stock_alert || 5]
  );
  return result.rows[0];
};

// Actualizar producto
const update = async (id, product) => {
  const { name, price, stock, category, expiry_date, min_stock_alert } = product;
  const result = await db.query(
    `UPDATE products 
     SET name=$1, price=$2, stock=$3, category=$4, expiry_date=$5, min_stock_alert=$6
     WHERE id=$7 RETURNING *`,
    [name, price, stock, category, expiry_date, min_stock_alert, id]
  );
  return result.rows[0];
};

// Eliminar producto (solo si stock = 0)
const remove = async (id) => {
  const product = await getById(id);
  if (!product) throw new Error('Producto no existe');
  if (product.stock !== 0) throw new Error('No se puede eliminar producto con stock > 0');
  await db.query('DELETE FROM products WHERE id = $1', [id]);
  return true;
};

// Alertas: bajo stock (stock <= min_stock_alert)
const getLowStock = async () => {
  const result = await db.query(
    'SELECT * FROM products WHERE stock <= min_stock_alert AND stock > 0 ORDER BY (stock::float / min_stock_alert) ASC'
  );
  return result.rows;
};

// Alertas: próximos a vencer (30 días)
const getExpiringSoon = async (days = 30) => {
  const result = await db.query(
    `SELECT * FROM products 
     WHERE expiry_date <= CURRENT_DATE + INTERVAL '1 day' * $1 
       AND expiry_date > CURRENT_DATE
     ORDER BY expiry_date ASC`,
    [days]
  );
  return result.rows;
};

// Productos críticos (bajo stock + vencimiento próximo)
const getCritical = async () => {
  const lowStock = await getLowStock();
  const expiring = await getExpiringSoon(30);
  // Combinar y evitar duplicados (un producto puede estar en ambas)
  const map = new Map();
  [...lowStock, ...expiring].forEach(p => map.set(p.id, p));
  return Array.from(map.values());
};

module.exports = { getAll, getById, create, update, remove, getLowStock, getExpiringSoon, getCritical };