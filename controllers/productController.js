const db = require('../config/db');
const redisClient = require('../config/redis');

exports.getAllProducts = async (req, res) => {
  try {
    // 1. Lấy tham số phân trang và chế độ cache từ URL (?page=1&limit=10&cache=off)
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 10);
    const offset = (page - 1) * limit;
    const useCache = req.query.cache !== 'off';

    // Tạo key cache riêng biệt cho từng trang và số dòng
    const cacheKey = `products:page=${page}:limit=${limit}`;

    // 2. Nếu bật Cache, kiểm tra dữ liệu trong Redis trước
    if (useCache) {
      const cachedData = await redisClient.get(cacheKey);
      if (cachedData) {
        const parsed = JSON.parse(cachedData);
        return res.status(200).json({
          source: 'Redis Cache',
          data: parsed.data,
          pagination: parsed.pagination
        });
      }
    }

    // 3. Truy vấn tổng số sản phẩm và dữ liệu theo trang từ MySQL
    const [[{ total }]] = await db.query('SELECT COUNT(*) AS total FROM products');
    const [rows] = await db.query(
      'SELECT * FROM products LIMIT ? OFFSET ?',
      [limit, offset]
    );

    const pagination = {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    };

    // 4. Lưu kết quả vào Redis (hết hạn sau 60 giây) nếu đang bật chế độ Cache
    if (useCache) {
      await redisClient.setEx(
        cacheKey,
        60,
        JSON.stringify({ data: rows, pagination })
      );
    }

    return res.status(200).json({
      source: 'Database',
      data: rows,
      pagination
    });
  } catch (error) {
    console.error('Lỗi tại getAllProducts:', error);
    return res.status(500).json({ message: 'Lỗi server: ' + error.message });
  }
};