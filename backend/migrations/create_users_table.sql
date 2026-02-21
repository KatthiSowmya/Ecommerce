-- Migration: Create users table for authentication
-- Run this SQL in your MySQL database

USE asset;

-- Create users table if it doesn't exist
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  phone VARCHAR(20),
  role ENUM('buyer', 'seller', 'delivery') NOT NULL DEFAULT 'buyer',
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role)
);

-- Insert demo users for testing
INSERT INTO users (full_name, email, phone, role, password) VALUES
  ('Demo Seller', 'seller@demo.com', '1234567890', 'seller', 'pass123'),
  ('Demo Buyer', 'buyer@demo.com', '0987654321', 'buyer', 'pass123'),
  ('Demo Delivery', 'delivery@demo.com', '5555555555', 'delivery', 'pass123')
ON DUPLICATE KEY UPDATE email=email;

-- Verify the users table
SELECT id, full_name, email, role FROM users;

-- Update products table to ensure seller_id references users table
-- (Only if products table already exists)
ALTER TABLE products 
ADD CONSTRAINT fk_seller 
FOREIGN KEY (seller_id) REFERENCES users(id) 
ON DELETE CASCADE;
