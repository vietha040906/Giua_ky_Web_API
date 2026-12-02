SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, price, description) VALUES 
('Laptop Dell XPS', 1500.00, 'Laptop cao cấp mỏng nhẹ'),
('Chuột Logitech', 50.00, 'Chuột không dây'),
('Bàn phím cơ', 100.00, 'Bàn phím cơ Red Switch');