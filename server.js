const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Import Routes
const productRoutes = require('./routes/productRoutes');

// Middleware
app.use(cors());
app.use(express.json());

//  Routes
app.use('/api/products', productRoutes);

//  chạy Server
app.listen(port, () => {
  console.log(`Server đang chạy tại http://localhost:${port}`);
});