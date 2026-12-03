SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products VALUES (1,'Laptop Dell XPS',1500.00,'Laptop cao cấp mỏng nhẹ','2026-11-28 12:46:05');
INSERT INTO products VALUES (2,'Chuột Logitech',50.00,'Chuột không dây','2026-11-28 12:46:05');
INSERT INTO products VALUES (3,'Bàn phím cơ',100.00,'Bàn phím cơ Red Switch','2026-11-28 12:46:05');
INSERT INTO products VALUES (4,'Laptop Dell XPS',1500.00,'Laptop cao cấp','2026-11-28 12:47:18');
INSERT INTO products VALUES (5,'Chuột Logitech',50.00,'Chuột không dây','2026-11-28 12:47:18');
INSERT INTO products VALUES (6,'Bàn phím cơ',100.00,'Bàn phím cơ','2026-11-28 12:47:18');
INSERT INTO products VALUES (7,'Laptop Dell XPS',1500.00,'Laptop cao cấp mỏng nhẹ','2026-11-28 12:47:57');
INSERT INTO products VALUES (8,'Chuột Logitech',50.00,'Chuột không dây','2026-11-28 12:47:57');
INSERT INTO products VALUES (9,'Bàn phím cơ',100.00,'Bàn phím cơ Red Switch','2026-11-28 12:47:57');
INSERT INTO products VALUES (10,'Laptop Dell XPS',1500.00,'Laptop cao cấp mỏng nhẹ','2026-11-28 12:47:58');
INSERT INTO products VALUES (11,'Chuột Logitech',50.00,'Chuột không dây','2026-11-28 12:47:58');
INSERT INTO products VALUES (12,'Bàn phím cơ',100.00,'Bàn phím cơ Red Switch','2026-11-28 12:47:58');
INSERT INTO products VALUES (13,'Laptop Dell XPS',1500.00,'Laptop cao cấp mỏng nhẹ','2026-11-28 12:48:17');
INSERT INTO products VALUES (14,'Chuột Logitech',50.00,'Chuột không dây','2026-11-28 12:48:17');
INSERT INTO products VALUES (15,'Bàn phím cơ',100.00,'Bàn phím cơ Red Switch','2026-11-28 12:48:17');
INSERT INTO products VALUES (16,'Laptop Dell XPS',1500.00,'Laptop cao cấp mỏng nhẹ','2026-11-28 12:48:22');
INSERT INTO products VALUES (17,'Chuột Logitech',50.00,'Chuột không dây','2026-11-28 12:48:22');
INSERT INTO products VALUES (18,'Bàn phím cơ',100.00,'Bàn phím cơ Red Switch','2026-11-28 12:48:22');