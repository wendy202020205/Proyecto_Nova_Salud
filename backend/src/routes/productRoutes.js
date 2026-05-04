const express = require('express');
const productController = require('../controllers/productController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

const router = express.Router();

// Todas las rutas de productos requieren autenticación
router.use(authMiddleware);

// Rutas de consulta (admin y seller)
router.get('/', productController.getProducts);
router.get('/alerts/low-stock', productController.lowStockAlerts);
router.get('/alerts/expiring', productController.expiringAlerts);
router.get('/alerts/critical', productController.criticalAlerts);
router.get('/:id', productController.getProductById);

// Rutas de modificación (solo admin)
router.post('/', roleMiddleware(['admin']), productController.createProduct);
router.put('/:id', roleMiddleware(['admin']), productController.updateProduct);
router.delete('/:id', roleMiddleware(['admin']), productController.deleteProduct);

module.exports = router;