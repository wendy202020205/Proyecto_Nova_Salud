const express = require('express');
const saleController = require('../controllers/saleController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();
router.use(authMiddleware); // todas las rutas requieren login

router.post('/', saleController.createSale);
router.get('/', saleController.getSalesHistory);
router.get('/:id', saleController.getSaleDetail);

module.exports = router;