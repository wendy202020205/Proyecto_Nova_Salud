// src/controllers/statsController.js
const db = require('../utils/db');

const getDailySales = async (req, res) => {
  const result = await db.query(`
    SELECT DATE(sale_date) as date, SUM(total_amount) as total
    FROM sales
    WHERE sale_date >= NOW() - INTERVAL '30 days'
    GROUP BY DATE(sale_date)
    ORDER BY date DESC
    LIMIT 7
  `);
  res.json(result.rows);
};

const getTopProducts = async (req, res) => {
  const result = await db.query(`
    SELECT p.name, SUM(si.quantity) as total_sold
    FROM sale_items si
    JOIN products p ON si.product_id = p.id
    GROUP BY p.id
    ORDER BY total_sold DESC
    LIMIT 5
  `);
  res.json(result.rows);
};

module.exports = { getDailySales, getTopProducts };