const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Import Routes
const productRoutes = require('./routes/productRoutes');

// Cấu hình CORS cho phép Frontend đọc được các Header của Rate-limit
app.use(cors({
  exposedHeaders: ['RateLimit-Limit', 'RateLimit-Remaining', 'RateLimit-Reset', 'Retry-After']
}));

app.use(express.json());

// Cấu hình Rate-limiting: Tối đa 30 requests mỗi 1 phút cho mỗi IP
const apiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 phút
  max: 3, // Giới hạn 30 requests / phút (dễ test 429 khi demo)
  standardHeaders: true, // Trả về thông tin rate limit qua header RateLimit-*
  legacyHeaders: false,
  message: {
    status: 429,
    message: 'Vui lòng thử lại sau 1 phút!'
  }
});

// Áp dụng Rate-limiting cho toàn bộ đường dẫn /api

app.use('/api', apiLimiter);

// Routes
app.use('/api/products', productRoutes);

// Khởi chạy Server
app.listen(port, () => {
  console.log(`Server đang chạy tại http://localhost:${port}`);
});