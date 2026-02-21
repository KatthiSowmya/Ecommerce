-- Migration: Add category, description, and image_url to products table
-- Run this SQL in your MySQL database

USE asset;

-- Add new columns to products table if they don't exist
ALTER TABLE products 
ADD COLUMN IF NOT EXISTS category VARCHAR(100) DEFAULT 'general',
ADD COLUMN IF NOT EXISTS description TEXT,
ADD COLUMN IF NOT EXISTS image_url VARCHAR(500);

-- Update existing products with default images based on name
UPDATE products 
SET image_url = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop'
WHERE image_url IS NULL AND (LOWER(name) LIKE '%shoe%' OR LOWER(category) LIKE '%shoe%');

UPDATE products 
SET image_url = 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop'
WHERE image_url IS NULL AND (LOWER(name) LIKE '%laptop%' OR LOWER(name) LIKE '%computer%' OR LOWER(category) LIKE '%electronic%');

UPDATE products 
SET image_url = 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=400&fit=crop'
WHERE image_url IS NULL AND (LOWER(name) LIKE '%shirt%' OR LOWER(category) LIKE '%cloth%');

-- Default image for any remaining products
UPDATE products 
SET image_url = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop'
WHERE image_url IS NULL;

-- Verify the changes
SELECT id, name, category, description, image_url FROM products LIMIT 10;
