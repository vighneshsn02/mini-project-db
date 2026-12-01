-- ============================================================================
-- Local Artisan Handicraft & Market - MySQL / phpMyAdmin Database Schema & Seed
-- Compatible with MySQL 5.7+ / MariaDB 10.4+ (XAMPP / phpMyAdmin)
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `artisan_market`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `artisan_market`;

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `wishlist`;
DROP TABLE IF EXISTS `reviews`;
DROP TABLE IF EXISTS `order_items`;
DROP TABLE IF EXISTS `orders`;
DROP TABLE IF EXISTS `craft_stories`;
DROP TABLE IF EXISTS `products`;
DROP TABLE IF EXISTS `categories`;
DROP TABLE IF EXISTS `artisans`;
DROP TABLE IF EXISTS `admins`;
DROP TABLE IF EXISTS `users`;

SET FOREIGN_KEY_CHECKS = 1;

-- ----------------------------------------------------------------------------
-- 1. USERS TABLE (Customers, Artisans, and Admins)
-- Default password for all seeded accounts: Password123!
-- ----------------------------------------------------------------------------
CREATE TABLE `users` (
  `id` CHAR(36) NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(30) DEFAULT '',
  `role` ENUM('customer', 'artisan', 'admin') NOT NULL DEFAULT 'customer',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_email` (`email`),
  KEY `idx_users_role` (`role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 2. ADMINS TABLE
-- Admin profiles and governance permissions linked to users.
-- ----------------------------------------------------------------------------
CREATE TABLE `admins` (
  `id` CHAR(36) NOT NULL,
  `user_id` CHAR(36) NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `access_level` VARCHAR(50) NOT NULL DEFAULT 'super_admin',
  `department` VARCHAR(100) DEFAULT 'Platform Governance & KYC',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_admins_user_id` (`user_id`),
  CONSTRAINT `fk_admins_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 3. ARTISANS TABLE
-- Artisan profiles with workshop location coordinates and KYC status.
-- ----------------------------------------------------------------------------
CREATE TABLE `artisans` (
  `id` CHAR(36) NOT NULL,
  `user_id` CHAR(36) NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `profile_image` TEXT,
  `location` VARCHAR(200) NOT NULL,
  `district` VARCHAR(100) DEFAULT '',
  `state` VARCHAR(100) DEFAULT '',
  `craft_type` VARCHAR(120) NOT NULL,
  `experience` INT NOT NULL DEFAULT 1,
  `description` TEXT,
  `latitude` DECIMAL(10, 7) NOT NULL DEFAULT 14.4258000,
  `longitude` DECIMAL(10, 7) NOT NULL DEFAULT 74.4172000,
  `verification_status` ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_artisans_user_id` (`user_id`),
  KEY `idx_artisans_status` (`verification_status`),
  KEY `idx_artisans_coords` (`latitude`, `longitude`),
  CONSTRAINT `fk_artisans_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 4. CATEGORIES TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `categories` (
  `id` CHAR(36) NOT NULL,
  `name` VARCHAR(120) NOT NULL,
  `description` TEXT,
  `image` TEXT,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_categories_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 5. PRODUCTS TABLE
-- Authentic Indian handmade items produced by verified artisans.
-- ----------------------------------------------------------------------------
CREATE TABLE `products` (
  `id` CHAR(36) NOT NULL,
  `artisan_id` CHAR(36) NOT NULL,
  `category_id` CHAR(36) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `description` TEXT NOT NULL,
  `price` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  `material` VARCHAR(150) NOT NULL,
  `stock` INT NOT NULL DEFAULT 0,
  `production_time` VARCHAR(100) DEFAULT '3-5 days',
  `craft_type` VARCHAR(120) DEFAULT 'Handmade Craft',
  `image_url` TEXT NOT NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_products_artisan` (`artisan_id`),
  KEY `idx_products_category` (`category_id`),
  KEY `idx_products_price` (`price`),
  CONSTRAINT `fk_products_artisan` FOREIGN KEY (`artisan_id`) REFERENCES `artisans` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_products_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 6. CRAFT STORIES TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `craft_stories` (
  `id` CHAR(36) NOT NULL,
  `artisan_id` CHAR(36) NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `craft_name` VARCHAR(150) NOT NULL,
  `region` VARCHAR(150) DEFAULT 'India',
  `history` TEXT NOT NULL,
  `materials_used` TEXT,
  `traditional_techniques` TEXT,
  `cultural_significance` TEXT,
  `manufacturing_process` TEXT,
  `image_url` TEXT,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_stories_artisan` (`artisan_id`),
  CONSTRAINT `fk_stories_artisan` FOREIGN KEY (`artisan_id`) REFERENCES `artisans` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 7. ORDERS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `orders` (
  `id` CHAR(36) NOT NULL,
  `customer_id` CHAR(36) NOT NULL,
  `total_amount` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  `address` LONGTEXT NOT NULL,
  `status` ENUM('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled') NOT NULL DEFAULT 'confirmed',
  `payment_method` VARCHAR(60) DEFAULT 'Cash on Delivery',
  `payment_status` ENUM('pending', 'paid', 'failed') NOT NULL DEFAULT 'pending',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_orders_customer` (`customer_id`),
  KEY `idx_orders_status` (`status`),
  CONSTRAINT `fk_orders_customer` FOREIGN KEY (`customer_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 8. ORDER ITEMS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `order_items` (
  `id` CHAR(36) NOT NULL,
  `order_id` CHAR(36) NOT NULL,
  `product_id` CHAR(36) NOT NULL,
  `artisan_id` CHAR(36) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `quantity` INT NOT NULL DEFAULT 1,
  `price` DECIMAL(10, 2) NOT NULL,
  `image_url` TEXT,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_order_items_order` (`order_id`),
  KEY `idx_order_items_product` (`product_id`),
  CONSTRAINT `fk_order_items_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_order_items_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 9. REVIEWS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `reviews` (
  `id` CHAR(36) NOT NULL,
  `customer_id` CHAR(36) NOT NULL,
  `product_id` CHAR(36) NOT NULL,
  `rating` TINYINT NOT NULL,
  `comment` TEXT,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_customer_product_review` (`customer_id`, `product_id`),
  KEY `idx_reviews_product` (`product_id`),
  CONSTRAINT `fk_reviews_customer` FOREIGN KEY (`customer_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_reviews_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 10. WISHLIST TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `wishlist` (
  `id` CHAR(36) NOT NULL,
  `customer_id` CHAR(36) NOT NULL,
  `product_id` CHAR(36) NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_customer_wishlist_item` (`customer_id`, `product_id`),
  KEY `idx_wishlist_customer` (`customer_id`),
  CONSTRAINT `fk_wishlist_customer` FOREIGN KEY (`customer_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_wishlist_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- SEED DATA
-- Password for all demo accounts: Password123!
-- ============================================================================

INSERT INTO `users` (`id`, `name`, `email`, `password`, `phone`, `role`) VALUES
('00000000-0000-0000-0000-000000000001', 'Admin Master', 'admin@artisanmarket.org', '$2y$10$lfguI5EEr9sNgM/gL0N20uGt4ysgw51i8RHgbzfDPkqTDBzM/RoqS', '+91 9876543210', 'admin'),
('10000000-0000-0000-0000-000000000001', 'Rajesh Naik', 'rajesh.naik@artisan.org', '$2y$10$lfguI5EEr9sNgM/gL0N20uGt4ysgw51i8RHgbzfDPkqTDBzM/RoqS', '+91 9448123451', 'artisan'),
('10000000-0000-0000-0000-000000000002', 'Rukmani Devi', 'rukmani.devi@artisan.org', '$2y$10$lfguI5EEr9sNgM/gL0N20uGt4ysgw51i8RHgbzfDPkqTDBzM/RoqS', '+91 9835123452', 'artisan'),
('10000000-0000-0000-0000-000000000003', 'Balaram Prajapati', 'balaram.pottery@artisan.org', '$2y$10$lfguI5EEr9sNgM/gL0N20uGt4ysgw51i8RHgbzfDPkqTDBzM/RoqS', '+91 9732123453', 'artisan'),
('10000000-0000-0000-0000-000000000004', 'Syed Ghouse Mohiuddin', 'ghouse.bidri@artisan.org', '$2y$10$lfguI5EEr9sNgM/gL0N20uGt4ysgw51i8RHgbzfDPkqTDBzM/RoqS', '+91 9480123454', 'artisan'),
('10000000-0000-0000-0000-000000000005', 'Anandi Ben Patel', 'anandi.kutch@artisan.org', '$2y$10$lfguI5EEr9sNgM/gL0N20uGt4ysgw51i8RHgbzfDPkqTDBzM/RoqS', '+91 9924123455', 'artisan'),
('10000000-0000-0000-0000-000000000006', 'Mohan Lal Sharma', 'mohan.jaipurpottery@artisan.org', '$2y$10$lfguI5EEr9sNgM/gL0N20uGt4ysgw51i8RHgbzfDPkqTDBzM/RoqS', '+91 9414123456', 'artisan'),
('10000000-0000-0000-0000-000000000007', 'K. Narayana Rao', 'narayana.pochampally@artisan.org', '$2y$10$lfguI5EEr9sNgM/gL0N20uGt4ysgw51i8RHgbzfDPkqTDBzM/RoqS', '+91 9848123457', 'artisan'),
('10000000-0000-0000-0000-000000000008', 'Syed Abdul Rahman', 'abdul.channapatna@artisan.org', '$2y$10$lfguI5EEr9sNgM/gL0N20uGt4ysgw51i8RHgbzfDPkqTDBzM/RoqS', '+91 9845123458', 'artisan'),
('10000000-0000-0000-0000-000000000009', 'Shobha Kurup', 'shobha.coir@artisan.org', '$2y$10$lfguI5EEr9sNgM/gL0N20uGt4ysgw51i8RHgbzfDPkqTDBzM/RoqS', '+91 9447123459', 'artisan'),
('10000000-0000-0000-0000-000000000010', 'Govindram Verma', 'govind.varanasi@artisan.org', '$2y$10$lfguI5EEr9sNgM/gL0N20uGt4ysgw51i8RHgbzfDPkqTDBzM/RoqS', '+91 9450123460', 'artisan'),
('20000000-0000-0000-0000-000000000001', 'Aditi Rao', 'aditi.rao@gmail.com', '$2y$10$lfguI5EEr9sNgM/gL0N20uGt4ysgw51i8RHgbzfDPkqTDBzM/RoqS', '+91 9820011101', 'customer'),
('20000000-0000-0000-0000-000000000002', 'Rohan Kulkarni', 'rohan.k@gmail.com', '$2y$10$lfguI5EEr9sNgM/gL0N20uGt4ysgw51i8RHgbzfDPkqTDBzM/RoqS', '+91 9820011102', 'customer');

INSERT INTO `admins` (`id`, `user_id`, `name`, `email`, `access_level`, `department`) VALUES
('a1000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'Admin Master', 'admin@artisanmarket.org', 'super_admin', 'Platform Governance & KYC');

INSERT INTO `artisans` (`id`, `user_id`, `name`, `profile_image`, `location`, `district`, `state`, `craft_type`, `experience`, `description`, `latitude`, `longitude`, `verification_status`) VALUES
('30000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'Rajesh Naik', '/images/products/bamboo-basket.jpg', 'Kumta, Uttara Kannada', 'Uttara Kannada', 'Karnataka', 'Traditional Bamboo Craft', 18, 'Master craftsman dedicated to sustainable bamboo homeware and intricate decorative wickerwork passed through 4 generations.', 14.4258000, 74.4172000, 'approved'),
('30000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000002', 'Rukmani Devi', '/images/products/madhubani-painting.jpg', 'Ranti Village, Madhubani', 'Madhubani', 'Bihar', 'Madhubani / Mithila Painting', 25, 'National award recipient creating authentic Mithila paintings on handmade paper using twigs, nibs, and organic plant extracts.', 26.3547000, 86.0747000, 'approved'),
('30000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000003', 'Balaram Prajapati', '/images/products/bankura-horse.jpg', 'Panchmura, Bankura', 'Bankura', 'West Bengal', 'Terracotta Craft', 22, 'Renowned terracotta sculptor famed for traditional Bankura ritual horses, temple tiles, and eco-friendly red clay tableware.', 23.2323000, 87.0715000, 'approved'),
('30000000-0000-0000-0000-000000000004', '10000000-0000-0000-0000-000000000004', 'Syed Ghouse Mohiuddin', '/images/products/bidriware-vase.jpg', 'Old City, Bidar', 'Bidar', 'Karnataka', 'Bidriware Silver Inlay', 30, 'Custodian of 500-year-old Bahmani metal artistry, embedding pure 99.9% silver wire onto blackened zinc-copper alloys.', 17.9104000, 77.5199000, 'approved'),
('30000000-0000-0000-0000-000000000005', '10000000-0000-0000-0000-000000000005', 'Anandi Ben Patel', '/images/products/kutch-embroidery.jpg', 'Bhuj, Kutch', 'Kutch', 'Gujarat', 'Kutch Rogan & Embroidery', 19, 'Practitioner of castor-oil Rogan painting and mirrorwork textile embroidery, keeping pastoral tribal heritages thriving.', 23.2420000, 69.6669000, 'approved'),
('30000000-0000-0000-0000-000000000006', '10000000-0000-0000-0000-000000000006', 'Mohan Lal Sharma', '/images/products/jaipur-blue-pottery.jpg', 'Kot Jeweler, Jaipur', 'Jaipur', 'Rajasthan', 'Jaipur Blue Pottery', 27, 'Master of clay-free quartz pottery decorated with cobalt oxides and Egyptian paste firing recipes.', 26.9124000, 75.7873000, 'approved'),
('30000000-0000-0000-0000-000000000007', '10000000-0000-0000-0000-000000000007', 'K. Narayana Rao', '/images/products/pochampally-ikat.jpg', 'Bhoodan Pochampally, Yadadri', 'Yadadri Bhuvanagiri', 'Telangana', 'Pochampally Ikat Handloom', 32, 'Master handloom weaver celebrated for mathematical Pagdu Bandhu warp-and-weft tie-dye geometric silk sarees.', 17.3456000, 78.8152000, 'approved'),
('30000000-0000-0000-0000-000000000008', '10000000-0000-0000-0000-000000000008', 'Syed Abdul Rahman', '/images/products/channapatna-toys.jpg', 'Gombegala Ooru, Channapatna', 'Ramanagara', 'Karnataka', 'Channapatna Wooden Toys', 16, 'Creates non-toxic, safe children toys using Ivory wood (Wrightia tinctoria) and organic vegetable lacquers.', 12.6518000, 77.2089000, 'approved'),
('30000000-0000-0000-0000-000000000009', '10000000-0000-0000-0000-000000000009', 'Shobha Kurup', '/images/products/kerala-coir.jpg', 'Muhamma, Alappuzha', 'Alappuzha', 'Kerala', 'Eco Golden Coir Craft', 14, 'Transforms raw coconut husk fibers into biodegradable rugs, decorative garden planters, and sculpted home decor.', 9.4981000, 76.3388000, 'approved'),
('30000000-0000-0000-0000-000000000010', '10000000-0000-0000-0000-000000000010', 'Govindram Verma', '/images/products/varanasi-ganesha.jpg', 'Khojwan, Varanasi', 'Varanasi', 'Uttar Pradesh', 'Varanasi Wooden Lacquerware', 21, 'Preserves age-old wood-turning techniques carving miniature deities, educational games, and vermillion pots.', 25.3176000, 82.9739000, 'approved');

INSERT INTO `categories` (`id`, `name`, `description`, `image`) VALUES
('40000000-0000-0000-0000-000000000001', 'Bamboo & Cane Crafts', 'Eco-friendly, hand-woven bamboo baskets, lamp shades, and home decor from Western Ghats and North East India.', '/images/products/bamboo-basket.jpg'),
('40000000-0000-0000-0000-000000000002', 'Pottery & Terracotta', 'Hand-thrown earthen clay ceramics, Bankura horses, terracotta cookware, and Jaipur blue pottery.', '/images/products/bankura-horse.jpg'),
('40000000-0000-0000-0000-000000000003', 'Handloom & Textiles', 'Heritage weave sarees, ikat fabrics, Kutchi embroidered stoles, and natural dyed artisan apparel.', '/images/products/pochampally-ikat.jpg'),
('40000000-0000-0000-0000-000000000004', 'Wooden Crafts & Toys', 'GI-tagged non-toxic Channapatna lac-turnery toys, carved teak decor, and folk figurines.', '/images/products/channapatna-toys.jpg'),
('40000000-0000-0000-0000-000000000005', 'Traditional Paintings', 'Folk and tribal artworks including Madhubani, Pattachitra, Warli, and Rogan art on cloth and paper.', '/images/products/madhubani-painting.jpg'),
('40000000-0000-0000-0000-000000000006', 'Metal Inlay & Bidriware', 'Intricate silver and brass wire inlays on blackened zinc alloys originating from historical Deccan courts.', '/images/products/bidriware-vase.jpg'),
('40000000-0000-0000-0000-000000000007', 'Eco-Coir & Natural Fiber', 'Biodegradable coconut coir table mats, jute planters, and fiber wall hangings from coastal groves.', '/images/products/kerala-coir.jpg'),
('40000000-0000-0000-0000-000000000008', 'Traditional Jewelry & Accessories', 'Handmade brass filigree, lac bangles, terracotta neckpieces, and Kutch mirrorwork accessories.', '/images/products/kutch-embroidery.jpg');

INSERT INTO `products` (`id`, `artisan_id`, `category_id`, `name`, `description`, `price`, `material`, `stock`, `production_time`, `craft_type`, `image_url`) VALUES
('50000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000001', 'Kumta Handwoven Bamboo Tokri (Fruit Basket)', 'Traditional coastal Karnataka bamboo lattice tokri hand-split by Medar artisans using seasoned Western Ghats bamboo and neem-oil preservation.', 650.00, 'Seasoned Forest Bamboo & Cane', 24, '3 days', 'Traditional Bamboo Craft', '/images/products/bamboo-basket.jpg'),
('50000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000001', 'Artisan Bamboo & Cane Chhatri Lamp Shade', 'Bell-shaped handwoven bamboo pendant lamp shade featuring double-cross warp twill weaving that casts warm geometric patterns.', 1250.00, 'Fine Rattan Cane & Bamboo Strips', 15, '5 days', 'Traditional Bamboo Craft', '/images/products/bamboo-lamp.jpg'),
('50000000-0000-0000-0000-000000000003', '30000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000001', 'Handcrafted Bamboo Storage Dalya Set (2 Pcs)', 'Nested pair of smoked bamboo grain and dry-fruit storage baskets bound with split rattan cane rims.', 780.00, 'Smoked Bamboo & Rattan Cane', 40, '3 days', 'Traditional Bamboo Craft', '/images/products/bamboo-basket.jpg'),
('50000000-0000-0000-0000-000000000004', '30000000-0000-0000-0000-000000000002', '40000000-0000-0000-0000-000000000005', 'Tree of Life Kohbar Madhubani Painting', 'GI-tagged Mithila painting on handmade cotton rag paper using bamboo nibs, kajal ink, and natural turmeric, indigo, and palash pigments.', 2400.00, 'Handmade Khadi Paper & Natural Dyes', 8, '7 days', 'Madhubani / Mithila Painting', '/images/products/madhubani-painting.jpg'),
('50000000-0000-0000-0000-000000000005', '30000000-0000-0000-0000-000000000002', '40000000-0000-0000-0000-000000000005', 'Mithila Kachni & Bharni Folk Wall Art', 'Hand-drawn Mithila storytelling artwork featuring traditional double-line borders, fine kachni hatching, and auspicious lotus motifs.', 1850.00, 'Cow-dung Washed Handmade Paper & Mineral Pigments', 12, '5 days', 'Madhubani / Mithila Painting', '/images/products/madhubani-painting.jpg'),
('50000000-0000-0000-0000-000000000006', '30000000-0000-0000-0000-000000000002', '40000000-0000-0000-0000-000000000005', 'Mithila Peacock & Fish Bookmark Folio (Set of 5)', 'Collector set of 5 hand-painted Mithila motifs symbolizing prosperity and harmony, crafted on thick cotton rag paper.', 450.00, 'Handmade Cotton Rag Paper & Botanical Inks', 30, '2 days', 'Madhubani / Mithila Painting', '/images/products/madhubani-painting.jpg'),
('50000000-0000-0000-0000-000000000007', '30000000-0000-0000-0000-000000000003', '40000000-0000-0000-0000-000000000002', 'GI-Tagged Panchmura Bankura Terracotta Horse Pair', 'Iconic erect-eared Bankura ritual horses from Panchmura village, hollow-thrown on a potter wheel and fired in wood-burning pit kilns.', 1800.00, 'Bankura Alluvial Terracotta Clay', 10, '6 days', 'Terracotta Craft', '/images/products/bankura-horse.jpg'),
('50000000-0000-0000-0000-000000000008', '30000000-0000-0000-0000-000000000003', '40000000-0000-0000-0000-000000000002', 'Panchmura Earthen Terracotta Handi with Lid', 'Slow-cooked red clay handi that naturally balances pH and infuses traditional Indian curries and biryanis with an earthy aroma.', 890.00, 'Lead-free Red Earthenware Clay', 25, '3 days', 'Terracotta Craft', '/images/products/bankura-horse.jpg'),
('50000000-0000-0000-0000-000000000009', '30000000-0000-0000-0000-000000000003', '40000000-0000-0000-0000-000000000002', 'Bankura Terracotta Temple Bell Windchime', 'Hand-carved acoustic clay bells strung with natural jute twine and adorned with traditional Bengali folk engravings.', 750.00, 'Fired Terracotta & Jute Twine', 18, '3 days', 'Terracotta Craft', '/images/products/bankura-horse.jpg'),
('50000000-0000-0000-0000-000000000010', '30000000-0000-0000-0000-000000000004', '40000000-0000-0000-0000-000000000006', 'Bidriware Pure Silver Inlay Surahi Vase', 'GI-tagged Bidar metalcraft vase cast in zinc-copper alloy, inlaid with 99.9% pure silver Phool-Jhar floral motifs and blackened in Bidar Fort soil.', 3800.00, 'Zinc-Copper Alloy & 99.9% Pure Silver', 6, '12 days', 'Bidriware Silver Inlay', '/images/products/bidriware-vase.jpg'),
('50000000-0000-0000-0000-000000000011', '30000000-0000-0000-0000-000000000004', '40000000-0000-0000-0000-000000000006', 'Bidri Tehnishan Silver Inlay Paan Box', 'Heirloom Deccan-style keepsake and jewelry box featuring deep-cut silver sheet inlay and velvet-black oxidized patina.', 2450.00, 'Blackened Bidri Alloy & Pure Silver Foil', 14, '7 days', 'Bidriware Silver Inlay', '/images/products/bidriware-vase.jpg'),
('50000000-0000-0000-0000-000000000012', '30000000-0000-0000-0000-000000000004', '40000000-0000-0000-0000-000000000006', 'Ashrafi Star-Patterned Bidriware Coaster Pair', 'Hand-chiseled Bidar coasters inlaid with fine silver wire in classic Bahmani starburst geometry.', 1950.00, 'Bidri Metal & Fine Silver Wire', 9, '6 days', 'Bidriware Silver Inlay', '/images/products/bidriware-vase.jpg'),
('50000000-0000-0000-0000-000000000013', '30000000-0000-0000-0000-000000000005', '40000000-0000-0000-0000-000000000003', 'Bhuj Rabari Shisha Mirrorwork Dupatta', 'Hand-embroidered Kutchi stole stitched by Bhuj artisans with genuine hand-cut glass mirrors (abhla) and vibrant silk chain-stitch motifs.', 2800.00, 'Handspun Kala Cotton & Glass Mirrors', 11, '14 days', 'Kutch Rogan & Embroidery', '/images/products/kutch-embroidery.jpg'),
('50000000-0000-0000-0000-000000000014', '30000000-0000-0000-0000-000000000005', '40000000-0000-0000-0000-000000000003', 'Kutch Ahir Embroidered Wall Toran & Tapestry', 'Traditional Gujarati doorway tapestry showcasing geometric Ahir needlework, cotton tassels, and reflective shisha work.', 1750.00, 'Dyed Cotton Canvas, Silk Thread & Mirrors', 10, '8 days', 'Kutch Rogan & Embroidery', '/images/products/kutch-embroidery.jpg'),
('50000000-0000-0000-0000-000000000015', '30000000-0000-0000-0000-000000000005', '40000000-0000-0000-0000-000000000003', 'Kutch Patchwork Banjara Tote Bag', 'Artisan shoulder bag crafted from vintage Kutchi embroidered textile panels, braided cotton straps, and brass ghungroo bells.', 1150.00, 'Upcycled Kutchi Cotton & Brass Bells', 22, '4 days', 'Kutch Rogan & Embroidery', '/images/products/kutch-embroidery.jpg'),
('50000000-0000-0000-0000-000000000016', '30000000-0000-0000-0000-000000000006', '40000000-0000-0000-0000-000000000002', 'Jaipur Blue Pottery Floral Wall Plate (10")', 'GI-tagged clay-free Jaipur blue pottery crafted from quartz stone powder, multani mitti, and cobalt oxide hand-painted in Mughal arabesques.', 1600.00, 'Quartz Powder, Glass Cullet & Natural Gum', 15, '5 days', 'Jaipur Blue Pottery', '/images/products/jaipur-blue-pottery.jpg'),
('50000000-0000-0000-0000-000000000017', '30000000-0000-0000-0000-000000000006', '40000000-0000-0000-0000-000000000002', 'Jaipur Blue Pottery Hand-Glazed Planter & Vase Set', 'Turquoise and cobalt glazed quartz-ceramic vessels that resist cracking and brighten indoor living spaces.', 1350.00, 'Glazed Quartz Ceramic Paste', 20, '4 days', 'Jaipur Blue Pottery', '/images/products/jaipur-blue-pottery.jpg'),
('50000000-0000-0000-0000-000000000018', '30000000-0000-0000-0000-000000000006', '40000000-0000-0000-0000-000000000002', 'Jaipur Blue Pottery Ceramic Door Knobs (Set of 4)', 'Hand-painted Rajasthani floral ceramic cabinet pulls fitted with antique brass backplates and screws.', 680.00, 'Quartzite Paste & Brass Hardware', 35, '2 days', 'Jaipur Blue Pottery', '/images/products/jaipur-blue-pottery.jpg'),
('50000000-0000-0000-0000-000000000019', '30000000-0000-0000-0000-000000000007', '40000000-0000-0000-0000-000000000003', 'GI-Certified Pochampally Double Ikat Silk Saree', 'Authentic Bhoodan Pochampally patola-weave saree with razor-sharp geometric diamond motifs resist-dyed before weaving on pit looms.', 6800.00, '100% Pure Mulberry Silk', 5, '21 days', 'Pochampally Ikat Handloom', '/images/products/pochampally-ikat.jpg'),
('50000000-0000-0000-0000-000000000020', '30000000-0000-0000-0000-000000000007', '40000000-0000-0000-0000-000000000003', 'Pochampally Handloom Silk-Cotton Festive Saree', 'Breathable Telangana handloom saree woven in contrasting crimson and gold ikat borders with natural madder dye.', 4200.00, 'Mulberry Silk & Combed Cotton', 12, '12 days', 'Pochampally Ikat Handloom', '/images/products/pochampally-ikat.jpg'),
('50000000-0000-0000-0000-000000000021', '30000000-0000-0000-0000-000000000007', '40000000-0000-0000-0000-000000000003', 'Pochampally Ikat Handloom Table Runner & Stole', 'Hand-dyed indigo and terracotta ikat weave runner crafted on traditional wooden pit looms in Nalgonda.', 1350.00, 'Organic Handloom Cotton', 25, '4 days', 'Pochampally Ikat Handloom', '/images/products/pochampally-ikat.jpg'),
('50000000-0000-0000-0000-000000000022', '30000000-0000-0000-0000-000000000008', '40000000-0000-0000-0000-000000000004', 'GI-Tagged Channapatna Wooden Toy Gift Set', 'Non-toxic Aale Mara (ivory wood) toys hand-turned on lathes and polished with natural vegetable lac, turmeric, and indigo dyes.', 950.00, 'Wrightia Tinctoria Wood & Vegetable Lac', 45, '3 days', 'Channapatna Wooden Toys', '/images/products/channapatna-toys.jpg'),
('50000000-0000-0000-0000-000000000023', '30000000-0000-0000-0000-000000000008', '40000000-0000-0000-0000-000000000004', 'Channapatna Lacquered Dolls & Figurines Pair', 'Traditional Karnataka lathe-turned couple figurines buffed with dry screw-pine leaves for a glass-smooth organic sheen.', 790.00, 'Aale Mara Softwood & Natural Lac', 28, '3 days', 'Channapatna Wooden Toys', '/images/products/channapatna-toys.jpg'),
('50000000-0000-0000-0000-000000000024', '30000000-0000-0000-0000-000000000008', '40000000-0000-0000-0000-000000000004', 'Channapatna Wooden Spinning Top (Lattu) Set (3 Pcs)', 'Classic Indian wooden spinning tops finished in vibrant kumkum red, turmeric yellow, and forest green lac.', 390.00, 'Seasoned Ivory Wood & Tree Resin Lac', 50, '1 day', 'Channapatna Wooden Toys', '/images/products/channapatna-toys.jpg'),
('50000000-0000-0000-0000-000000000025', '30000000-0000-0000-0000-000000000009', '40000000-0000-0000-0000-000000000007', 'Alappuzha Hand-Braided Coir & Coconut Shell Wall Clock', 'Eco-friendly coastal Kerala craft combining braided golden coconut coir rope and polished coconut shell inlay.', 920.00, 'Golden Kerala Coir & Coconut Shell', 32, '3 days', 'Eco Golden Coir Craft', '/images/products/kerala-coir.jpg'),
('50000000-0000-0000-0000-000000000026', '30000000-0000-0000-0000-000000000009', '40000000-0000-0000-0000-000000000007', 'Artisan Coconut Shell & Coir Table Lampshade', 'Hand-carved coconut shell shade accented with natural coir cord, casting warm ambient light for study or living rooms.', 1150.00, 'Polished Coconut Shell & Coir Twine', 26, '4 days', 'Eco Golden Coir Craft', '/images/products/kerala-coir.jpg'),
('50000000-0000-0000-0000-000000000027', '30000000-0000-0000-0000-000000000009', '40000000-0000-0000-0000-000000000007', 'Kerala Golden Coir Braided Door Mat & Planter Set', 'Biodegradable saline-retted coconut fiber welcome mat paired with a moisture-retaining coir hanging basket.', 640.00, '100% Natural Coconut Coir', 60, '2 days', 'Eco Golden Coir Craft', '/images/products/kerala-coir.jpg'),
('50000000-0000-0000-0000-000000000028', '30000000-0000-0000-0000-000000000010', '40000000-0000-0000-0000-000000000004', 'Varanasi Hand-Carved Wooden Ganesha Idol', 'GI-tagged Kashi wooden sculpture hand-carved from fragrant white teak (Shivani) wood with fine traditional chisel detailing.', 1650.00, 'White Teak Wood (Shivani)', 12, '6 days', 'Varanasi Wooden Lacquerware', '/images/products/varanasi-ganesha.jpg'),
('50000000-0000-0000-0000-000000000029', '30000000-0000-0000-0000-000000000010', '40000000-0000-0000-0000-000000000004', 'Kashi Lacquered Wooden Sindoor Box (Kumkum Dani)', 'Lathe-turned ceremonial vermillion container from Khojwan, Varanasi, finished in natural crimson and turmeric lac.', 420.00, 'Seasoned Wood & Herbal Lac', 30, '2 days', 'Varanasi Wooden Lacquerware', '/images/products/channapatna-toys.jpg'),
('50000000-0000-0000-0000-000000000030', '30000000-0000-0000-0000-000000000010', '40000000-0000-0000-0000-000000000008', 'Varanasi Hand-Carved Wooden Miniature Temple Shrine', 'Intricately turned and carved Kashi wooden home altar piece finished with natural beeswax and herbal polish.', 1290.00, 'Seasoned White Teak & Natural Beeswax', 15, '5 days', 'Varanasi Wooden Lacquerware', '/images/products/varanasi-ganesha.jpg');

INSERT INTO `craft_stories` (`id`, `artisan_id`, `title`, `craft_name`, `region`, `history`, `materials_used`, `traditional_techniques`, `cultural_significance`, `manufacturing_process`, `image_url`) VALUES
('60000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001', 'Bamboo Symphony: The Coastal Weaving Heritage of Kumta', 'Kumta Bamboo & Cane Weaving', 'Uttara Kannada, Karnataka', 'Originating centuries ago along the rain-drenched Western Ghats, coastal bamboo weaving was initially developed by indigenous Medar communities to construct fishing traps, grain silos, and household vessels.', 'Native Green Timber Bamboo (Bambusa bambos), Rattan Cane, organic neem oil preservative baths, and natural turmeric dye.', 'Splitting bamboo culms with custom curved machetes (Koithu), boiling in salt water to prevent borers, hand-planing ultra-thin pliable ribs, and double-cross warp twill weaving.', 'In coastal Karnataka folklore, bamboo represents resilience, flexibility, and unbroken ancestral lineage.', '1. Bamboo Selection & Harvesting. 2. Soaking & Seasoning in saline water. 3. Strip slicing into 1mm ribbon splints. 4. Interlocking tight lattice base. 5. Rim binding using split rattan cane.', '/images/products/bamboo-basket.jpg'),
('60000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000002', 'Sacred Geometries: The Living Lines of Mithila Paintings', 'Madhubani / Mithila Painting', 'Mithila Region, Bihar', 'Legend records that King Janaka commissioned local women artists to paint the town of Mithila for the wedding of his daughter Sita to Prince Rama.', 'Cotton rag paper treated with cow-dung wash, bamboo twigs, fine metal nibs, soot (kajal), and pigments derived from aparajita flowers, madder root, and turmeric.', 'Fine double-line border tracing, non-overlapping geometric hatching (kachni), flat color pigment filling (bharni), and symbolic storytelling motifs.', 'Mithila art serves as a visual prayer connecting cosmic forces, nature deities, and familial prosperity.', '1. Base preparation with organic wash. 2. Freehand black outline sketching using bamboo twigs. 3. Detailed kachni hatching. 4. Layering botanical pigment fills. 5. Sun drying.', '/images/products/madhubani-painting.jpg'),
('60000000-0000-0000-0000-000000000003', '30000000-0000-0000-0000-000000000003', 'Fires of Panchmura: The Eternal Bankura Terracotta Horses', 'Bankura Terracotta Craft', 'Bankura, West Bengal', 'The Malla rulers of Bengal patronized terracotta during the 16th and 17th centuries when stone was scarce. Rural potters developed monumental guardian horses.', 'High-grade silt clay collected from local riverbeds, fine sand, paddy husk, and dry sal wood fuel for low-oxygen pit kilns.', 'Hollow cylinder wheel throwing for legs, neck, and torso; hand-pinched and carved ceremonial ears and tails; applique floral medallions.', 'The Bankura horse is a recognized GI emblem of Indian folk craft, embodying quiet courage and earthen endurance.', '1. River silt levigation and kneading. 2. Wheel-throwing tubular components. 3. Assembling torso, neck, and ears. 4. Surface incision. 5. Slow-burning wood kiln firing at 800C.', '/images/products/bankura-horse.jpg'),
('60000000-0000-0000-0000-000000000004', '30000000-0000-0000-0000-000000000004', 'Moonlit Silver on Velvet Midnight: The Alchemy of Bidriware', 'Bidriware Silver Inlay', 'Bidar, Karnataka', 'Brought to Bidar in the 14th century during the Bahmani Sultanate, local Deccani artisans perfected permanently blackening cast zinc using soil from Bidar Fort.', 'Cast alloy of 95% zinc and 5% copper, 99.9% pure silver wire and flat sheet, and nitre-rich soil found in Bidar fort cellars.', 'Sand-cast hollow moulding, stylus chisel engraving (kandikari), hammer-tapping pure silver foil into carved grooves, and chemical blackening.', 'Historically commissioned as royal hookahs and betel boxes by Bahmani royalty, Bidriware represents Indo-Persian courtly luxury.', '1. Sand casting alloy. 2. Copper sulphate temporary darkening. 3. Freehand chisel tracing. 4. Cold inlay hammering of silver wire. 5. Boiling in fort soil mixture.', '/images/products/bidriware-vase.jpg'),
('60000000-0000-0000-0000-000000000008', '30000000-0000-0000-0000-000000000008', 'Laughter on Lathes: The Pure Forest Toys of Channapatna', 'Channapatna Lacquerware Woodcraft', 'Ramanagara, Karnataka', 'Tipu Sultan invited master Persian artisans to train local craftspeople in lathe turnery over two centuries ago, earning Channapatna the title Town of Toys.', 'Aale Mara (Wrightia tinctoria), non-toxic vegetable lac, turmeric for yellow, indigo for blue, and kumkum for scarlet.', 'High-speed manual wood turning on spindle lathes, friction polishing with dry screw pine leaves, and heating natural lac sticks against spinning wood.', 'Cherished across Karnataka households, Channapatna toys symbolize safe learning, zero plastic, and harmony with forestry.', '1. Wood cutting and seasoning for 3 months. 2. Centering wood block on lathe. 3. Shaping curved parts. 4. Applying colored lacquer stick. 5. Buffing with Talegari leaf.', '/images/products/channapatna-toys.jpg');

INSERT INTO `orders` (`id`, `customer_id`, `total_amount`, `address`, `status`, `payment_method`, `payment_status`) VALUES
('70000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', 1900.00, '{"street":"42, Indiranagar 100ft Road","city":"Bengaluru","state":"Karnataka","postal_code":"560038","phone":"+91 9820011101"}', 'delivered', 'Cash on Delivery', 'paid'),
('70000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000002', 2400.00, '{"street":"14, Koregaon Park Lane 5","city":"Pune","state":"Maharashtra","postal_code":"411001","phone":"+91 9820011102"}', 'shipped', 'Simulated UPI', 'paid');

INSERT INTO `order_items` (`id`, `order_id`, `product_id`, `artisan_id`, `name`, `quantity`, `price`, `image_url`) VALUES
('80000000-0000-0000-0000-000000000001', '70000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001', 'Kumta Handwoven Bamboo Tokri (Fruit Basket)', 1, 650.00, '/images/products/bamboo-basket.jpg'),
('80000000-0000-0000-0000-000000000002', '70000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000001', 'Artisan Bamboo & Cane Chhatri Lamp Shade', 1, 1250.00, '/images/products/bamboo-lamp.jpg'),
('80000000-0000-0000-0000-000000000003', '70000000-0000-0000-0000-000000000002', '50000000-0000-0000-0000-000000000004', '30000000-0000-0000-0000-000000000002', 'Tree of Life Kohbar Madhubani Painting', 1, 2400.00, '/images/products/madhubani-painting.jpg');

INSERT INTO `reviews` (`id`, `customer_id`, `product_id`, `rating`, `comment`) VALUES
('90000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000001', 5, 'Exceptional craftsmanship! The bamboo finish is silky smooth with zero splinters. Fits perfectly on our dining table.'),
('90000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000002', '50000000-0000-0000-0000-000000000002', 5, 'The light pattern this lamp casts at night is pure magic. It arrived safely packaged in eco-straw.'),
('90000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000004', 5, 'Rukmani Devi is a true living master. You can literally smell the organic botanical pigments. A museum piece for our home.');

INSERT INTO `wishlist` (`id`, `customer_id`, `product_id`) VALUES
('a0000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000010'),
('a0000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000019');
