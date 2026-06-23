CREATE DATABASE IF NOT EXISTS dinesh_tex_db;
USE dinesh_tex_db;

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255),
  google_id VARCHAR(255),
  phone VARCHAR(20),
  avatar VARCHAR(500),
  role ENUM('user','admin') DEFAULT 'user',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE addresses (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  address_line1 VARCHAR(500) NOT NULL,
  address_line2 VARCHAR(500),
  city VARCHAR(100) NOT NULL,
  state VARCHAR(100) NOT NULL,
  pincode VARCHAR(10) NOT NULL,
  country VARCHAR(100) DEFAULT 'India',
  landmark VARCHAR(255),
  is_default BOOLEAN DEFAULT FALSE,
  latitude DECIMAL(10,8),
  longitude DECIMAL(11,8),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE categories (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  image VARCHAR(500),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  short_description VARCHAR(500),
  price DECIMAL(10,2) NOT NULL,
  discount_price DECIMAL(10,2),
  category_id INT,
  fabric VARCHAR(100),
  color VARCHAR(100),
  blouse_color VARCHAR(100),
  border VARCHAR(100),
  length VARCHAR(50),
  width VARCHAR(50),
  weight VARCHAR(50),
  care_instructions TEXT,
  sku VARCHAR(100) UNIQUE,
  stock_quantity INT DEFAULT 0,
  is_featured BOOLEAN DEFAULT FALSE,
  is_bestseller BOOLEAN DEFAULT FALSE,
  is_new_arrival BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  tags TEXT,
  model_3d_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

CREATE TABLE product_images (
  id INT PRIMARY KEY AUTO_INCREMENT,
  product_id INT NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  alt_text VARCHAR(255),
  is_primary BOOLEAN DEFAULT FALSE,
  sort_order INT DEFAULT 0,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE product_3d_models (
  id INT PRIMARY KEY AUTO_INCREMENT,
  product_id INT NOT NULL,
  model_url VARCHAR(500) NOT NULL,
  texture_url VARCHAR(500),
  color_hex VARCHAR(7),
  color_name VARCHAR(100),
  is_default BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE cart (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_cart (user_id)
);

CREATE TABLE cart_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  cart_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT DEFAULT 1,
  saved_for_later BOOLEAN DEFAULT FALSE,
  color_variant VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (cart_id) REFERENCES cart(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE wishlist (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE KEY unique_wishlist (user_id, product_id)
);

CREATE TABLE orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  order_number VARCHAR(50) UNIQUE NOT NULL,
  address_id INT NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL,
  shipping_cost DECIMAL(10,2) DEFAULT 0,
  discount DECIMAL(10,2) DEFAULT 0,
  total DECIMAL(10,2) NOT NULL,
  status ENUM('pending_verification','payment_verified','processing','shipped','delivered','cancelled','refunded') DEFAULT 'pending_verification',
  notes TEXT,
  tracking_number VARCHAR(255),
  shipped_at TIMESTAMP NULL,
  delivered_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (address_id) REFERENCES addresses(id)
);

CREATE TABLE order_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  color_variant VARCHAR(100),
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE TABLE payments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id INT NOT NULL,
  method ENUM('googlepay','phonepe','paytm') NOT NULL,
  qr_image VARCHAR(500),
  screenshot VARCHAR(500),
  amount DECIMAL(10,2) NOT NULL,
  status ENUM('pending','verified','rejected') DEFAULT 'pending',
  transaction_id VARCHAR(255),
  verified_by INT,
  verified_at TIMESTAMP NULL,
  rejection_reason TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (verified_by) REFERENCES users(id)
);

CREATE TABLE qr_codes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  method ENUM('googlepay','phonepe','paytm') NOT NULL,
  qr_image VARCHAR(500) NOT NULL,
  upi_id VARCHAR(255),
  is_active BOOLEAN DEFAULT TRUE,
  uploaded_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (uploaded_by) REFERENCES users(id)
);

CREATE TABLE reviews (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  order_id INT,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  photos TEXT,
  is_approved BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  admin_reply TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (product_id) REFERENCES products(id),
  FOREIGN KEY (order_id) REFERENCES orders(id)
);

CREATE TABLE coupons (
  id INT PRIMARY KEY AUTO_INCREMENT,
  code VARCHAR(50) UNIQUE NOT NULL,
  discount_type ENUM('percentage','fixed') NOT NULL,
  discount_value DECIMAL(10,2) NOT NULL,
  min_order DECIMAL(10,2) DEFAULT 0,
  max_uses INT,
  used_count INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  expires_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default admin
INSERT INTO users (name, email, password, role) VALUES 
('Admin', 'admin@dineshTex.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

-- Insert categories
INSERT INTO categories (name, slug, description) VALUES
('Kanchipuram Silk Sarees', 'kanchipuram-silk', 'Authentic handwoven Kanchipuram silk sarees from Tamil Nadu'),
('Bridal Sarees', 'bridal', 'Exquisite bridal collection for the perfect wedding'),
('Soft Silk Sarees', 'soft-silk', 'Lightweight and comfortable soft silk sarees'),
('Temple Border Sarees', 'temple-border', 'Traditional temple border design sarees'),
('Party Wear Sarees', 'party-wear', 'Elegant party wear collection'),
('Festival Collection', 'festival', 'Special festival collection sarees');

-- Insert sample products
INSERT INTO products (name, slug, description, short_description, price, discount_price, category_id, fabric, color, border, sku, stock_quantity, is_featured, is_bestseller, tags) VALUES
('Royal Kanchipuram Pure Silk Saree', 'royal-kanchipuram-pure-silk', 'Exquisite handwoven Kanchipuram pure silk saree with rich zari work and traditional peacock motifs. This masterpiece represents centuries of Tamil Nadu weaving heritage.', 'Pure silk Kanchipuram with peacock motifs', 25999.00, 22999.00, 1, 'Pure Silk', 'Maroon', 'Gold Zari', 'DT-KPM-001', 15, TRUE, TRUE, 'kanchipuram,pure silk,peacock,zari'),
('Bridal Red Kanjeevaram Saree', 'bridal-red-kanjeevaram', 'Stunning bridal red Kanjeevaram saree with elaborate gold zari border and traditional mango motifs. Perfect for South Indian weddings.', 'Bridal red with gold zari mango motifs', 35999.00, 32999.00, 2, 'Pure Silk', 'Bridal Red', 'Heavy Gold Zari', 'DT-BRD-001', 8, TRUE, TRUE, 'bridal,kanjeevaram,wedding'),
('Elegant Soft Silk Purple Saree', 'elegant-soft-silk-purple', 'Lightweight soft silk saree in regal purple with delicate floral patterns. Easy to drape and maintain.', 'Lightweight soft silk in regal purple', 8999.00, 7499.00, 3, 'Soft Silk', 'Purple', 'Silver', 'DT-SSK-001', 25, TRUE, FALSE, 'soft silk,purple,lightweight'),
('Temple Border Green Silk Saree', 'temple-border-green-silk', 'Traditional green silk saree featuring authentic temple border design inspired by Tamil Nadu temple architecture.', 'Green silk with traditional temple border', 15999.00, 13999.00, 4, 'Art Silk', 'Green', 'Temple Border Gold', 'DT-TMP-001', 20, FALSE, TRUE, 'temple border,green,traditional'),
('Gold Party Wear Tissue Saree', 'gold-party-wear-tissue', 'Shimmering gold tissue saree perfect for parties and special occasions. Lightweight with a luxurious finish.', 'Gold tissue saree for parties', 12999.00, 10999.00, 5, 'Tissue', 'Gold', 'Gold Sequin', 'DT-PRT-001', 18, TRUE, FALSE, 'party wear,tissue,gold'),
('Festival Special Pink Silk Saree', 'festival-special-pink-silk', 'Vibrant pink silk saree from the festival collection with traditional motifs and rich border work.', 'Vibrant pink silk for festivals', 18999.00, 16999.00, 6, 'Pure Silk', 'Pink', 'Gold Zari', 'DT-FST-001', 12, FALSE, TRUE, 'festival,pink,silk'),
('Ivory Kanchipuram Wedding Saree', 'ivory-kanchipuram-wedding', 'Elegant ivory Kanchipuram saree with silver and gold dual-tone zari work for the sophisticated bride.', 'Ivory with dual-tone zari work', 42999.00, 39999.00, 1, 'Pure Silk', 'Ivory', 'Dual Tone Zari', 'DT-KPM-002', 5, TRUE, TRUE, 'kanchipuram,wedding,ivory'),
('Royal Blue Soft Silk Saree', 'royal-blue-soft-silk', 'Luxurious royal blue soft silk saree with intricate woven patterns and contrasting border.', 'Royal blue with intricate patterns', 11999.00, 9999.00, 3, 'Soft Silk', 'Royal Blue', 'Contrast Gold', 'DT-SSK-002', 22, TRUE, FALSE, 'soft silk,royal blue');

-- Insert sample reviews
INSERT INTO reviews (user_id, product_id, rating, comment, is_approved) VALUES
(1, 1, 5, 'Absolutely stunning saree! The silk quality is exceptional and the zari work is magnificent. Received many compliments.', TRUE),
(1, 2, 5, 'Perfect bridal saree. My daughter loved it for her wedding. The packaging was also very premium.', TRUE),
(1, 3, 4, 'Beautiful soft silk saree. Very comfortable to wear. The color is exactly as shown in the pictures.', TRUE);
