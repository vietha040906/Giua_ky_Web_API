const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Gọi hàm getAllProducts từ Controller khi có request GET
router.get('/', productController.getAllProducts);

// server.js đọc router
module.exports = router;