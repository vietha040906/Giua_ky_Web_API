const db = require('../config/db');
const redisClient = require('../config/redis');

//  'exports' giúp file khác gọi được hàm getAllProducts
exports.getAllProducts = async (req, res) => {
  const cacheKey = 'all_products';
  try {
    const cachedProducts = await redisClient.get(cacheKey);
    if (cachedProducts) {
      return res.status(200).json({
        source: 'Redis Cache',
        data: JSON.parse(cachedProducts)
      });
    }

    const [rows] = await db.query('SELECT * FROM products');
    await redisClient.setEx(cacheKey, 60, JSON.stringify(rows));

    res.status(200).json({
      source: 'Database',
      data: rows
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};