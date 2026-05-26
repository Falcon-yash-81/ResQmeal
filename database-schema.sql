-- ==========================================
-- ResQMeal Smart Food Donation System
-- PRODUCTION MYSQL DATABASE SCHEMAS
-- ==========================================

CREATE DATABASE IF NOT EXISTS resqmeal_db;
USE resqmeal_db;

-- 1. Restaurants Table
CREATE TABLE IF NOT EXISTS `restaurants` (
  `id` VARCHAR(50) NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(100) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `category` VARCHAR(100) DEFAULT 'General Diner',
  `contact` VARCHAR(50) NOT NULL,
  `location_name` VARCHAR(255) NOT NULL,
  `latitude` DECIMAL(10, 8) NOT NULL,
  `longitude` DECIMAL(11, 8) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. NGOs Table
CREATE TABLE IF NOT EXISTS `ngos` (
  `id` VARCHAR(50) NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(100) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `contact` VARCHAR(50) NOT NULL,
  `location_name` VARCHAR(255) NOT NULL,
  `latitude` DECIMAL(10, 8) NOT NULL,
  `longitude` DECIMAL(11, 8) NOT NULL,
  `capacity_meals` INT NOT NULL DEFAULT 100,
  `homeless_population` INT DEFAULT 0,
  `urgency_level` ENUM('low', 'medium', 'critical') DEFAULT 'medium',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Food Donations Table
CREATE TABLE IF NOT EXISTS `food_donations` (
  `id` VARCHAR(50) NOT NULL,
  `restaurant_id` VARCHAR(50) NOT NULL,
  `food_name` VARCHAR(200) NOT NULL,
  `quantity_meals` INT NOT NULL,
  `weight_kg` DECIMAL(8, 2) NOT NULL,
  `expiry_time` DATETIME NOT NULL,
  `food_category` ENUM('cooked', 'raw', 'bakery', 'packaged') DEFAULT 'cooked',
  `packaging_status` ENUM('sealed', 'contained', 'loose') DEFAULT 'contained',
  `prep_status_desc` TEXT,
  `location_desc` VARCHAR(255),
  `status` ENUM('available', 'matched', 'claimed', 'delivered') NOT NULL DEFAULT 'available',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`restaurant_id`) REFERENCES `restaurants` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. NGO Food Demands & Requests Table
CREATE TABLE IF NOT EXISTS `food_requests` (
  `id` VARCHAR(50) NOT NULL,
  `ngo_id` VARCHAR(50) NOT NULL,
  `food_category` VARCHAR(100) DEFAULT 'any',
  `quantity_requested` INT NOT NULL,
  `urgency` ENUM('low', 'medium', 'critical') DEFAULT 'medium',
  `status` ENUM('pending', 'matched', 'fulfilled') DEFAULT 'pending',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`ngo_id`) REFERENCES `ngos` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. Deliveries / Dispatch Tracking Table (Dijkstra Sequence Storage)
CREATE TABLE IF NOT EXISTS `deliveries` (
  `id` VARCHAR(50) NOT NULL,
  `donation_id` VARCHAR(50) NOT NULL,
  `ngo_id` VARCHAR(50) NOT NULL,
  `status` ENUM('assigned', 'picked_up', 'in_transit', 'delivered') DEFAULT 'assigned',
  `driver_name` VARCHAR(100) NOT NULL,
  `driver_phone` VARCHAR(50) NOT NULL,
  `eta_minutes` INT DEFAULT 15,
  `progress_percentage` INT DEFAULT 0,
  `current_lat` DECIMAL(10, 8),
  `current_lng` DECIMAL(11, 8),
  `route_nodes_sequence` TEXT COMMENT 'JSON Array of Dijkstra node codes e.g. ["R1", "W2", "N1"]',
  PRIMARY KEY (`id`),
  FOREIGN KEY (`donation_id`) REFERENCES `food_donations` (`id`) ON DELETE CASCADE,
  FOREIGN KEY (`ngo_id`) REFERENCES `ngos` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. Emergency Reports Table
CREATE TABLE IF NOT EXISTS `emergency_reports` (
  `id` VARCHAR(50) NOT NULL,
  `title` VARCHAR(150) NOT NULL,
  `description` TEXT NOT NULL,
  `location_name` VARCHAR(255) NOT NULL,
  `latitude` DECIMAL(10, 8) NOT NULL,
  `longitude` DECIMAL(11, 8) NOT NULL,
  `affected_people` INT NOT NULL,
  `meals_needed` INT NOT NULL,
  `urgency_level` ENUM('critical', 'severe') DEFAULT 'critical',
  `status` ENUM('active', 'mitigated') DEFAULT 'active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 7. Platform Admin Control Accounts
CREATE TABLE IF NOT EXISTS `admins` (
  `id` VARCHAR(50) NOT NULL,
  `username` VARCHAR(100) NOT NULL UNIQUE,
  `email` VARCHAR(100) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `auth_level` ENUM('root', 'operator') DEFAULT 'operator',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 8. Analytics Log Table
CREATE TABLE IF NOT EXISTS `analytics` (
  `id` INT AUTO_INCREMENT,
  `metric_date` DATE NOT NULL,
  `total_meals_saved` INT DEFAULT 0,
  `total_kg_rescued` DECIMAL(10, 2) DEFAULT 0.00,
  `active_ngos_count` INT DEFAULT 0,
  `co2_offset_kg` DECIMAL(10, 2) DEFAULT 0.00,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_date` (`metric_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed default operator
INSERT INTO `admins` (`id`, `username`, `email`, `password_hash`, `auth_level`)
VALUES ('ADMIN_1', 'admin_resq', 'admin@resqmeal.org', '$2b$12$R.S86b97WqCshkE3Xb8K.uU6NbeBHe13Xlq.S/FzP.28pP.u8uB5G', 'root');
