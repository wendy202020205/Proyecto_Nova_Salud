const express = require('express');
const { getDailySales, getTopProducts } = require('../controllers/statsController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();
router.use(authMiddleware);
router.get('/daily-sales', getDailySales);
router.get('/top-products', getTopProducts);

module.exports = router;