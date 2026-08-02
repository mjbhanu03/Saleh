-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Apr 25, 2026 at 02:20 PM
-- Server version: 8.4.7
-- PHP Version: 8.3.28

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `saleh`
--

-- --------------------------------------------------------

--
-- Table structure for table `tbl_address`
--

DROP TABLE IF EXISTS `tbl_address`;
CREATE TABLE IF NOT EXISTS `tbl_address` (
  `address_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `address1` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `address2` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `city` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `state` varchar(128) COLLATE utf8mb4_general_ci NOT NULL,
  `country` varchar(128) COLLATE utf8mb4_general_ci NOT NULL,
  `postal_code` varchar(24) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `latitude` decimal(16,14) DEFAULT NULL,
  `longitude` decimal(16,14) DEFAULT NULL,
  `is_default` tinyint(1) DEFAULT '0',
  `is_active` tinyint(1) DEFAULT '1',
  `is_deleted` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`address_id`)
) ENGINE=MyISAM AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_address`
--

INSERT INTO `tbl_address` (`address_id`, `user_id`, `address1`, `address2`, `city`, `state`, `country`, `postal_code`, `latitude`, `longitude`, `is_default`, `is_active`, `is_deleted`, `created_at`, `updated_at`) VALUES
(1, 5, 'B-302 Shyam Residency', 'Near Chandkheda Bus Stand', 'Ahmedabad', 'Gujarat', 'India', '382424', 23.11514318413684, 72.54644682601138, 1, 1, 0, '2026-04-24 06:30:00', '2026-04-24 06:30:00'),
(2, 5, '14 Radhe Villa', 'New CG Road', 'Ahmedabad', 'Gujarat', 'India', '382424', 23.11890000000000, 72.55200000000000, 0, 1, 0, '2026-04-24 06:35:00', '2026-04-24 06:35:00'),
(3, 5, 'Shop 8 Krishna Complex', 'Sabarmati', 'Ahmedabad', 'Gujarat', 'India', '380005', 23.07900000000000, 72.58800000000000, 0, 1, 0, '2026-04-24 06:40:00', '2026-04-24 06:40:00'),
(4, 15, '12 Ganesh Park Society', 'Opp Jain Temple, Motera', 'Ahmedabad', 'Gujarat', 'India', '380005', 23.11514318413684, 72.54644682601138, 1, 1, 0, '2026-04-25 03:45:00', '2026-04-25 03:45:00'),
(5, 15, 'C-11 Shukan Homes', 'Near Tapovan Circle', 'Ahmedabad', 'Gujarat', 'India', '382424', 23.13050000000000, 72.55340000000000, 0, 1, 0, '2026-04-25 03:48:00', '2026-04-25 03:48:00'),
(6, 16, 'A-104 Dev Heights', 'Near Vijay Cross Road', 'Ahmedabad', 'Gujarat', 'India', '380009', 23.03744000000000, 72.56600000000000, 1, 1, 0, '2026-04-25 04:40:00', '2026-04-25 04:40:00'),
(7, 16, '21 Nidhi Apartment', 'Satellite Road', 'Ahmedabad', 'Gujarat', 'India', '380015', 23.02720000000000, 72.51280000000000, 0, 1, 0, '2026-04-25 04:44:00', '2026-04-25 04:44:00'),
(8, 17, '22 Shivam Flats', 'Adajan Gam Circle', 'Surat', 'Gujarat', 'India', '395009', 21.19450000000000, 72.79330000000000, 1, 1, 0, '2026-04-25 04:42:00', '2026-04-25 04:42:00'),
(9, 17, '19 River View Residency', 'Vesu', 'Surat', 'Gujarat', 'India', '395007', 21.14580000000000, 72.77090000000000, 0, 1, 0, '2026-04-25 04:46:00', '2026-04-25 04:46:00'),
(10, 17, 'Office 305 Fortune Mall', 'Piplod', 'Surat', 'Gujarat', 'India', '395007', 21.15310000000000, 72.77840000000000, 0, 1, 0, '2026-04-25 04:48:00', '2026-04-25 04:48:00'),
(11, 18, 'B-9 Alkapuri Residency', 'Jetalpur Road', 'Vadodara', 'Gujarat', 'India', '390007', 22.31310000000000, 73.17470000000000, 1, 1, 0, '2026-04-25 04:44:00', '2026-04-25 04:44:00'),
(12, 18, '7 Shree Hari Duplex', 'Gotri Road', 'Vadodara', 'Gujarat', 'India', '390021', 22.33500000000000, 73.15020000000000, 0, 1, 0, '2026-04-25 04:50:00', '2026-04-25 04:50:00'),
(13, 19, '301 Shree Apartment', 'Kalawad Road', 'Rajkot', 'Gujarat', 'India', '360005', 22.29160000000000, 70.79320000000000, 1, 1, 0, '2026-04-25 04:46:00', '2026-04-25 04:46:00'),
(14, 19, '45 Silver Nest', 'University Road', 'Rajkot', 'Gujarat', 'India', '360005', 22.30390000000000, 70.78100000000000, 0, 1, 0, '2026-04-25 04:52:00', '2026-04-25 04:52:00'),
(15, 20, 'C-17 Green City', 'Sector 21', 'Gandhinagar', 'Gujarat', 'India', '382021', 23.21560000000000, 72.63690000000000, 1, 1, 0, '2026-04-25 04:48:00', '2026-04-25 04:48:00'),
(16, 20, 'Flat 203 Riverfront Homes', 'Kudasan', 'Gandhinagar', 'Gujarat', 'India', '382421', 23.17330000000000, 72.65010000000000, 0, 1, 0, '2026-04-25 04:55:00', '2026-04-25 04:55:00'),
(17, 21, 'Flat 703 Blue Orchid', 'Andheri West', 'Mumbai', 'Maharashtra', 'India', '400058', 19.13640000000000, 72.82760000000000, 1, 1, 0, '2026-04-25 04:50:00', '2026-04-25 04:50:00'),
(18, 21, 'B-1202 Palm Residency', 'Powai', 'Mumbai', 'Maharashtra', 'India', '400076', 19.11760000000000, 72.90600000000000, 0, 1, 0, '2026-04-25 04:58:00', '2026-04-25 04:58:00'),
(19, 22, 'B-404 Sky Avenue', 'Baner Main Road', 'Pune', 'Maharashtra', 'India', '411045', 18.55900000000000, 73.78680000000000, 1, 1, 0, '2026-04-25 04:52:00', '2026-04-25 04:52:00'),
(20, 22, '12 Sunrise Tower', 'Hinjewadi Phase 1', 'Pune', 'Maharashtra', 'India', '411057', 18.59120000000000, 73.73890000000000, 0, 1, 0, '2026-04-25 05:00:00', '2026-04-25 05:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_advertisement`
--

DROP TABLE IF EXISTS `tbl_advertisement`;
CREATE TABLE IF NOT EXISTS `tbl_advertisement` (
  `advertisement_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint DEFAULT NULL,
  `title` varchar(256) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `latitude` decimal(16,14) NOT NULL,
  `longitude` decimal(16,14) NOT NULL,
  `location_name` varchar(256) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `city` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `state` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `country` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `sub_category_id` bigint DEFAULT NULL,
  `attribute_id` bigint NOT NULL,
  `additional_info` text COLLATE utf8mb4_general_ci,
  `extra_info` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `is_active` tinyint(1) DEFAULT '1',
  `is_deleted` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `price` decimal(10,2) NOT NULL,
  PRIMARY KEY (`advertisement_id`),
  KEY `sub_catgeory_id` (`sub_category_id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_advertisement`
--

INSERT INTO `tbl_advertisement` (`advertisement_id`, `user_id`, `title`, `description`, `latitude`, `longitude`, `location_name`, `city`, `state`, `country`, `sub_category_id`, `attribute_id`, `additional_info`, `extra_info`, `is_active`, `is_deleted`, `created_at`, `updated_at`, `price`) VALUES
(1, 5, 'Car', 'This is car.', 23.12110088946459, 72.83334409265032, 'Hill', 'Ahmedabad', 'Gujarat', 'India', 17, 0, 'hilarious', 'very good', 1, 0, '2026-04-25 11:48:28', '2026-04-25 11:58:31', 0.00),
(2, 5, 'Honda City 2018 Petrol', 'Single owner car with complete service history and clean papers.', 23.11514318413684, 72.54644682601138, 'Chandkheda', 'Ahmedabad', 'Gujarat', 'India', 17, 0, 'Insurance valid till Dec 2026', 'Excellent condition', 1, 0, '2026-04-24 07:40:00', '2026-04-24 07:40:00', 625000.00),
(3, 15, 'iPhone 13 Blue 128GB', 'No scratches, original charger included, battery health 88%.', 23.11514318413684, 72.54644682601138, 'Motera', 'Ahmedabad', 'Gujarat', 'India', 18, 0, 'Box available', 'Face ID working perfectly', 1, 0, '2026-04-25 04:15:00', '2026-04-25 04:15:00', 38999.00),
(4, 16, '2BHK Flat For Rent', 'Semi furnished flat near market and metro route.', 23.03744000000000, 72.56600000000000, 'Navrangpura', 'Ahmedabad', 'Gujarat', 'India', 19, 0, 'Family preferred', 'Maintenance extra', 1, 0, '2026-04-25 04:50:00', '2026-04-25 04:50:00', 18000.00),
(5, 17, 'Royal Enfield Classic 350', '2019 model bike, regularly serviced, first owner.', 21.19450000000000, 72.79330000000000, 'Adajan', 'Surat', 'Gujarat', 'India', 19, 0, 'New tyres fitted', 'Smooth engine', 1, 0, '2026-04-25 05:05:00', '2026-04-25 12:41:31', 152000.00),
(6, 18, 'MacBook Air M1 2020', 'Used for office work only, charger included.', 22.31310000000000, 73.17470000000000, 'Alkapuri', 'Vadodara', 'Gujarat', 'India', 11, 0, '8GB RAM 256GB SSD', 'Battery healthy', 1, 0, '2026-04-25 05:20:00', '2026-04-25 12:41:15', 56500.00),
(7, 19, 'Sofa Set 5 Seater', 'Premium fabric sofa with center table included.', 22.29160000000000, 70.79320000000000, 'Kalawad Road', 'Rajkot', 'Gujarat', 'India', 22, 0, 'Minor wear on one side', 'Very sturdy frame', 1, 0, '2026-04-25 05:35:00', '2026-04-25 12:41:00', 14500.00),
(8, 5, 'LG Smart TV 43 Inch', 'Android TV with remote and wall mount.', 23.11890000000000, 72.55200000000000, 'New CG Road', 'Ahmedabad', 'Gujarat', 'India', 18, 0, 'No display issue', 'Good sound quality', 1, 0, '2026-04-24 08:50:00', '2026-04-24 08:50:00', 22500.00),
(9, 5, 'Office Chair Revolving', 'Comfortable mesh office chair.', 23.07900000000000, 72.58800000000000, 'Sabarmati', 'Ahmedabad', 'Gujarat', 'India', 20, 0, 'Height adjustable', 'Used lightly', 1, 0, '2026-04-24 09:40:00', '2026-04-24 09:40:00', 3500.00),
(10, 16, 'Lenovo ThinkPad Laptop', 'i5 10th Gen with SSD.', 23.02720000000000, 72.51280000000000, 'Satellite', 'Surat', 'Gujarat', 'India', 18, 0, '8GB RAM', 'Office use only', 1, 0, '2026-04-25 04:58:00', '2026-04-25 12:45:47', 33500.00),
(11, 16, 'Study Table With Chair', 'Perfect for students and office use.', 23.03200000000000, 72.52000000000000, 'Jodhpur', 'Ahmedabad', 'Gujarat', 'India', 20, 0, 'Compact size', 'Strong wood', 1, 0, '2026-04-25 05:05:00', '2026-04-25 05:05:00', 4800.00);

-- --------------------------------------------------------

--
-- Table structure for table `tbl_advertisement_data`
--

DROP TABLE IF EXISTS `tbl_advertisement_data`;
CREATE TABLE IF NOT EXISTS `tbl_advertisement_data` (
  `advertisement_data_id` bigint NOT NULL AUTO_INCREMENT,
  `advertisement_id` bigint NOT NULL,
  `media_url` varchar(256) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `media_type` enum('image','video') COLLATE utf8mb4_general_ci NOT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_deleted` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`advertisement_data_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_advertisement_data`
--

INSERT INTO `tbl_advertisement_data` (`advertisement_data_id`, `advertisement_id`, `media_url`, `media_type`, `is_active`, `is_deleted`, `created_at`, `updated_at`) VALUES
(1, 1, 'photos.jpg', 'image', 1, 0, '2026-04-25 11:51:18', '2026-04-25 11:51:18');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_advertisement_discount`
--

DROP TABLE IF EXISTS `tbl_advertisement_discount`;
CREATE TABLE IF NOT EXISTS `tbl_advertisement_discount` (
  `product_discount_id` bigint NOT NULL AUTO_INCREMENT,
  `discount_id` bigint NOT NULL,
  `advertisement_id` bigint NOT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_deleted` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`product_discount_id`),
  UNIQUE KEY `discount_id` (`discount_id`,`advertisement_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tbl_attribute`
--

DROP TABLE IF EXISTS `tbl_attribute`;
CREATE TABLE IF NOT EXISTS `tbl_attribute` (
  `attribute_id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(128) COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_deleted` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`attribute_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tbl_banner`
--

DROP TABLE IF EXISTS `tbl_banner`;
CREATE TABLE IF NOT EXISTS `tbl_banner` (
  `banner_id` bigint NOT NULL AUTO_INCREMENT,
  `title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `image_url` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `redirect_type` enum('product','category','external') CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `redirect_id` bigint DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_deleted` tinyint(1) NOT NULL DEFAULT '0',
  `sort_order` int DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`banner_id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_banner`
--

INSERT INTO `tbl_banner` (`banner_id`, `title`, `image_url`, `redirect_type`, `redirect_id`, `is_active`, `is_deleted`, `sort_order`, `created_at`) VALUES
(1, '50% OFF Sale', 'uploads/banner1.jpg', '', 1, 1, 0, 1, '2026-04-13 00:30:33'),
(2, 'New Arrivals', 'uploads/banner2.jpg', 'category', 5, 1, 0, 3, '2026-04-13 00:30:33'),
(3, 'Top Products', 'uploads/banner3.jpg', 'product', 10, 1, 0, 4, '2026-04-13 00:30:33');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_cart_items`
--

DROP TABLE IF EXISTS `tbl_cart_items`;
CREATE TABLE IF NOT EXISTS `tbl_cart_items` (
  `cart_item_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint DEFAULT NULL,
  `advertisement_id` bigint DEFAULT NULL,
  `quantity` int DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`cart_item_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tbl_category`
--

DROP TABLE IF EXISTS `tbl_category`;
CREATE TABLE IF NOT EXISTS `tbl_category` (
  `category_id` bigint NOT NULL AUTO_INCREMENT,
  `cate_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `image_url` varchar(256) COLLATE utf8mb4_general_ci NOT NULL,
  `parent_id` bigint DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_deleted` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`category_id`),
  KEY `parent_id` (`parent_id`)
) ENGINE=InnoDB AUTO_INCREMENT=29 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_category`
--

INSERT INTO `tbl_category` (`category_id`, `cate_name`, `image_url`, `parent_id`, `is_active`, `is_deleted`, `created_at`, `updated_at`) VALUES
(1, 'Vehicle', '', NULL, 1, 0, '2026-04-24 05:04:47', '2026-04-24 05:04:47'),
(2, 'Real State', '', NULL, 1, 0, '2026-04-24 05:04:47', '2026-04-24 05:04:47'),
(3, 'Electronics', '', NULL, 1, 0, '2026-04-24 05:05:14', '2026-04-24 05:05:14'),
(4, 'Home', '', NULL, 1, 0, '2026-04-24 05:05:14', '2026-04-24 05:05:14'),
(5, 'Garden', '', NULL, 1, 0, '2026-04-24 05:05:45', '2026-04-24 05:05:45'),
(6, 'Fashion', '', NULL, 1, 0, '2026-04-24 05:05:45', '2026-04-24 05:05:45'),
(7, 'Beauty', '', NULL, 1, 0, '2026-04-24 05:06:08', '2026-04-24 05:06:08'),
(8, 'Sports\r\n', '', NULL, 1, 0, '2026-04-24 05:06:08', '2026-04-24 05:06:08'),
(9, 'Mobile Phones', '', 3, 1, 0, '2026-04-24 05:15:02', '2026-04-24 05:15:02'),
(10, 'Computers', '', 3, 1, 0, '2026-04-24 05:15:02', '2026-04-24 05:23:32'),
(11, 'Tablets', '', 3, 1, 0, '2026-04-24 05:15:32', '2026-04-24 05:23:35'),
(12, 'TV\'s', '', 3, 1, 0, '2026-04-24 05:15:32', '2026-04-24 05:23:37'),
(13, 'Cameras', '', 3, 1, 0, '2026-04-24 05:15:53', '2026-04-24 05:23:39'),
(14, 'Audio', '', 3, 1, 0, '2026-04-24 05:15:53', '2026-04-24 05:23:42'),
(15, 'Headphones\r\n', '', 3, 1, 0, '2026-04-24 05:16:02', '2026-04-24 05:23:44'),
(16, 'Apartments', '', 2, 1, 0, '2026-04-24 05:23:06', '2026-04-24 05:23:51'),
(17, 'Commercial', '', 2, 1, 0, '2026-04-24 05:23:06', '2026-04-24 05:23:53'),
(18, 'Commercial', '', 1, 1, 0, '2026-04-24 05:25:15', '2026-04-24 05:25:15'),
(19, 'Non-Transport', '', 1, 1, 0, '2026-04-24 05:25:15', '2026-04-24 05:25:15'),
(20, 'Construction Equipment Vehicle', '', 1, 1, 0, '2026-04-24 05:25:36', '2026-04-24 05:25:36'),
(21, 'Kitchen Appliances', '', 4, 1, 0, '2026-04-24 05:26:56', '2026-04-24 05:26:56'),
(22, 'Bedroom Appliances', '', 4, 1, 0, '2026-04-24 05:26:56', '2026-04-25 12:03:40'),
(23, 'Garden Tools', '', 5, 1, 0, '2026-04-24 05:27:42', '2026-04-24 05:27:42'),
(24, 'Seeds', '', 5, 1, 0, '2026-04-24 05:27:42', '2026-04-24 05:27:42'),
(25, 'Sneakers', '', 6, 1, 0, '2026-04-24 05:29:58', '2026-04-24 05:29:58'),
(26, 'Dresses\r\n', '', 6, 1, 0, '2026-04-24 05:29:58', '2026-04-24 05:29:58'),
(27, 'Lipstick', '', 7, 1, 0, '2026-04-24 05:31:35', '2026-04-24 05:31:35'),
(28, 'Foundation\r\n', '', 7, 1, 0, '2026-04-24 05:31:35', '2026-04-25 12:03:58');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_category_attribute`
--

DROP TABLE IF EXISTS `tbl_category_attribute`;
CREATE TABLE IF NOT EXISTS `tbl_category_attribute` (
  `category_attribute_id` bigint NOT NULL AUTO_INCREMENT,
  `sub_category_id` bigint NOT NULL,
  `attribute_id` bigint NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_deleted` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`category_attribute_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tbl_cms`
--

DROP TABLE IF EXISTS `tbl_cms`;
CREATE TABLE IF NOT EXISTS `tbl_cms` (
  `cms_id` bigint NOT NULL AUTO_INCREMENT,
  `title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`cms_id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_cms`
--

INSERT INTO `tbl_cms` (`cms_id`, `title`, `description`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(1, 'About Us', 'We are an online marketplace dedicated to providing high-quality products at affordable prices. Our mission is to make online shopping simple, reliable, and accessible to everyone. We partner with trusted sellers to ensure the best customer experience.', 1, 0, '2026-04-13 08:46:05', '2026-04-13 08:46:05'),
(2, 'Privacy Policy', 'We value your privacy and are committed to protecting your personal information. All data collected is used only to improve your shopping experience. We do not share your data with third parties without your consent, except as required by law.', 1, 0, '2026-04-13 08:46:05', '2026-04-13 08:46:05'),
(3, 'Terms & Conditions', 'By using our platform, you agree to comply with our terms and conditions. Users must provide accurate information and use the platform responsibly. We reserve the right to suspend accounts that violate our policies.', 1, 0, '2026-04-13 08:46:05', '2026-04-13 08:46:05'),
(4, 'Refund & Return Policy', 'Products can be returned within 7 days of delivery if they are damaged, defective, or not as described. Refunds are processed after verification and may take 5-7 business days to reflect in your account.', 1, 0, '2026-04-13 08:46:05', '2026-04-13 08:46:05'),
(5, 'Shipping Policy', 'We aim to deliver your orders within 3 to 7 business days. Delivery times may vary depending on your location and product availability. You will receive tracking updates once your order is shipped.', 1, 0, '2026-04-13 08:46:05', '2026-04-13 08:46:05'),
(6, 'Contact Us', 'If you have any questions or concerns, you can reach out to our support team via email or phone. We are here to help you with your queries and ensure a smooth shopping experience.', 1, 0, '2026-04-13 08:46:05', '2026-04-13 08:46:05');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_contact_us`
--

DROP TABLE IF EXISTS `tbl_contact_us`;
CREATE TABLE IF NOT EXISTS `tbl_contact_us` (
  `contact_id` bigint NOT NULL AUTO_INCREMENT,
  `contact_type` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `title` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `email` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `country_code` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `phone` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `status` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`contact_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tbl_discount`
--

DROP TABLE IF EXISTS `tbl_discount`;
CREATE TABLE IF NOT EXISTS `tbl_discount` (
  `discount_id` bigint NOT NULL AUTO_INCREMENT,
  `discount_name` varchar(152) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `amount_type` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `amount` decimal(10,2) DEFAULT NULL,
  `start_time` datetime DEFAULT NULL,
  `end_time` datetime DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`discount_id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_discount`
--

INSERT INTO `tbl_discount` (`discount_id`, `discount_name`, `amount_type`, `amount`, `start_time`, `end_time`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(1, '10% OFF', 'percentage', 10.00, '2026-04-01 00:00:00', '2026-04-30 23:59:59', 1, 0, '2026-04-13 05:24:42', '2026-04-15 04:51:42'),
(2, 'FLAT 150 OFF', 'fixed', 150.00, '2026-04-10 00:00:00', '2026-04-20 23:59:59', 1, 0, '2026-04-13 05:24:42', '2026-04-15 04:39:44'),
(3, '20% ', 'percentage', 20.00, '2026-04-05 00:00:00', '2026-04-25 23:59:59', 1, 0, '2026-04-13 05:24:42', '2026-04-15 04:51:47');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_faqs`
--

DROP TABLE IF EXISTS `tbl_faqs`;
CREATE TABLE IF NOT EXISTS `tbl_faqs` (
  `faq_id` bigint NOT NULL AUTO_INCREMENT,
  `question` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `answer` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`faq_id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_faqs`
--

INSERT INTO `tbl_faqs` (`faq_id`, `question`, `answer`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(1, 'How can I place an order?', 'You can place an order by selecting your desired product, choosing size and quantity, and clicking on the Buy Now or Add to Cart button. Then proceed to checkout and confirm your order.', 1, 0, '2026-04-13 08:44:04', '2026-04-13 08:44:04'),
(2, 'What payment methods are available?', 'We support Cash on Delivery (COD) and online payments including UPI, debit cards, credit cards, and net banking.', 1, 0, '2026-04-13 08:44:04', '2026-04-13 08:44:04'),
(3, 'How long does delivery take?', 'Delivery usually takes 3 to 7 business days depending on your location. You will receive tracking updates once your order is shipped.', 1, 0, '2026-04-13 08:44:04', '2026-04-13 08:44:04'),
(4, 'Can I cancel my order?', 'Yes, you can cancel your order before it is shipped. Once shipped, cancellation may not be possible, but you can request a return after delivery.', 1, 0, '2026-04-13 08:44:04', '2026-04-13 08:44:04'),
(5, 'How do I return a product?', 'Go to your orders, select the item you want to return, choose a return reason, and submit your request. Our team will process it accordingly.', 1, 0, '2026-04-13 08:44:04', '2026-04-13 08:44:04'),
(6, 'When will I receive my refund?', 'Refunds are processed within 5 to 7 working days after the returned product is received and verified.', 1, 0, '2026-04-13 08:44:04', '2026-04-13 08:44:04'),
(7, 'What should I do if I receive a damaged product?', 'If you receive a damaged product, you can raise a return or report request from your order details page and upload images as proof.', 1, 0, '2026-04-13 08:44:04', '2026-04-13 08:44:04'),
(8, 'How can I track my order?', 'You can track your order from the My Orders section. You will also receive updates via notifications.', 1, 0, '2026-04-13 08:44:04', '2026-04-13 08:44:04'),
(9, 'Do you offer exchange for products?', 'Yes, exchange is available for selected products. You can request an exchange from your order details if eligible.', 1, 0, '2026-04-13 08:44:04', '2026-04-13 08:44:04'),
(10, 'Is my personal information सुरक्षित and protected?', 'Yes, we use secure encryption and follow standard data protection practices to keep your personal information safe.', 1, 0, '2026-04-13 08:44:04', '2026-04-13 08:44:04');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_lang`
--

DROP TABLE IF EXISTS `tbl_lang`;
CREATE TABLE IF NOT EXISTS `tbl_lang` (
  `lang_id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`lang_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_lang`
--

INSERT INTO `tbl_lang` (`lang_id`, `name`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(1, 'English', 1, 0, '2026-04-24 05:51:51', '2026-04-24 05:51:51'),
(2, 'Spanish', 1, 0, '2026-04-24 05:51:51', '2026-04-24 05:51:51'),
(3, 'French', 1, 0, '2026-04-24 05:52:11', '2026-04-24 05:52:11'),
(4, 'Portugese', 1, 0, '2026-04-24 05:52:11', '2026-04-24 05:52:11'),
(5, 'Hindi', 1, 0, '2026-04-24 05:52:23', '2026-04-24 05:52:23');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_notification`
--

DROP TABLE IF EXISTS `tbl_notification`;
CREATE TABLE IF NOT EXISTS `tbl_notification` (
  `notification_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint DEFAULT NULL,
  `order_id` bigint DEFAULT NULL,
  `is_read` tinyint(1) DEFAULT '0',
  `message` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `is_active` tinyint(1) DEFAULT '1',
  `is_deleted` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`notification_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tbl_order`
--

DROP TABLE IF EXISTS `tbl_order`;
CREATE TABLE IF NOT EXISTS `tbl_order` (
  `order_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint DEFAULT NULL,
  `subtotal` decimal(16,2) NOT NULL,
  `total_price` decimal(16,2) DEFAULT NULL,
  `payment_type` varchar(56) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `address1` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `address2` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `postal_code` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `latitude` decimal(16,14) NOT NULL,
  `longitude` decimal(16,14) NOT NULL,
  `city` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `state` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `country` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`order_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tbl_order_items`
--

DROP TABLE IF EXISTS `tbl_order_items`;
CREATE TABLE IF NOT EXISTS `tbl_order_items` (
  `order_item_id` bigint NOT NULL AUTO_INCREMENT,
  `order_id` bigint DEFAULT NULL,
  `advertisement_id` bigint DEFAULT NULL,
  `title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `image_url` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `quantity` int DEFAULT NULL,
  `price` decimal(16,2) DEFAULT NULL,
  `category_name` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `sub_category_name` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `attribute_name` varchar(128) COLLATE utf8mb4_general_ci NOT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`order_item_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tbl_order_tracking`
--

DROP TABLE IF EXISTS `tbl_order_tracking`;
CREATE TABLE IF NOT EXISTS `tbl_order_tracking` (
  `track_id` bigint NOT NULL AUTO_INCREMENT,
  `order_id` bigint NOT NULL,
  `order_status` enum('pending','confirmed','packed','on_the_way','delivered','cancelled','returned') CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_deleted` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`track_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tbl_otp`
--

DROP TABLE IF EXISTS `tbl_otp`;
CREATE TABLE IF NOT EXISTS `tbl_otp` (
  `otp_id` bigint NOT NULL AUTO_INCREMENT,
  `email` varchar(256) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `otp` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `purpose` enum('s','f') CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `phone` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `country_code` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `is_used` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`otp_id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_otp`
--

INSERT INTO `tbl_otp` (`otp_id`, `email`, `otp`, `purpose`, `phone`, `country_code`, `is_used`, `created_at`, `updated_at`) VALUES
(1, 'jaymange52@gmail.com', '1264', 's', NULL, NULL, 0, '2026-04-25 08:58:29', '2026-04-25 08:58:29'),
(2, 'jaymange52@gmail.com', '1614', 's', NULL, NULL, 0, '2026-04-25 09:02:58', '2026-04-25 09:02:58'),
(3, 'jaymange52@gmail.com', '1434', 's', NULL, NULL, 0, '2026-04-25 09:05:00', '2026-04-25 09:05:00'),
(4, 'jaymange52@gmail.com', '1676', 's', NULL, NULL, 0, '2026-04-25 09:06:15', '2026-04-25 09:06:15'),
(5, 'jaymange52@gmail.com', '1701', 's', NULL, NULL, 0, '2026-04-25 09:07:08', '2026-04-25 09:07:08'),
(6, 'jaymange52@gmail.com', '1528', 's', NULL, NULL, 0, '2026-04-25 09:07:49', '2026-04-25 09:07:49'),
(7, 'jaymange263@gmail.com', '1328', 's', NULL, NULL, 0, '2026-04-25 09:09:20', '2026-04-25 09:09:20'),
(8, 'jaymange52@gmail.com', '1479', 's', NULL, NULL, 0, '2026-04-25 09:09:32', '2026-04-25 09:09:32'),
(9, 'jaymange52@gmail.com', '1893', 's', NULL, NULL, 0, '2026-04-25 09:10:12', '2026-04-25 09:10:12'),
(10, 'jaymange52@gmail.com', '1803', 's', NULL, NULL, 1, '2026-04-25 09:10:58', '2026-04-25 09:27:20'),
(11, 'jaymange52@gmail.com', '1772', 'f', NULL, NULL, 1, '2026-04-25 09:20:10', '2026-04-25 09:21:23');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_payment`
--

DROP TABLE IF EXISTS `tbl_payment`;
CREATE TABLE IF NOT EXISTS `tbl_payment` (
  `payment_id` bigint NOT NULL,
  `order_id` bigint NOT NULL,
  `payment_type` enum('COD','UPI','Card') COLLATE utf8mb4_unicode_ci NOT NULL,
  `upi_id` varchar(256) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `card_name` varchar(256) COLLATE utf8mb4_unicode_ci NOT NULL,
  `card_type` enum('debit','credit') COLLATE utf8mb4_unicode_ci NOT NULL,
  `card_expiry` varchar(16) COLLATE utf8mb4_unicode_ci NOT NULL,
  `card_number` varchar(256) COLLATE utf8mb4_unicode_ci NOT NULL,
  `card_brand` varchar(128) COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_deleted` tinyint NOT NULL DEFAULT '0',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `deleted_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tbl_report`
--

DROP TABLE IF EXISTS `tbl_report`;
CREATE TABLE IF NOT EXISTS `tbl_report` (
  `report_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `advertisement_id` bigint NOT NULL,
  `reason_id` bigint NOT NULL,
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `status` enum('Pending','Resolved','Rejected') CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL DEFAULT 'Pending',
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`report_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_report`
--

INSERT INTO `tbl_report` (`report_id`, `user_id`, `advertisement_id`, `reason_id`, `description`, `status`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(1, 15, 1, 1, NULL, 'Pending', 1, 0, '2026-04-25 14:06:18', '2026-04-25 14:07:52');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_report_reasons`
--

DROP TABLE IF EXISTS `tbl_report_reasons`;
CREATE TABLE IF NOT EXISTS `tbl_report_reasons` (
  `return_reason_id` bigint NOT NULL AUTO_INCREMENT,
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`return_reason_id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_report_reasons`
--

INSERT INTO `tbl_report_reasons` (`return_reason_id`, `description`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(1, 'Spam or Fraud\r\n', 1, 0, '2026-04-24 04:57:46', '2026-04-24 04:57:46'),
(2, 'False Information', 1, 0, '2026-04-24 04:57:46', '2026-04-24 04:57:46'),
(3, 'Inappropriate Content\r\n', 1, 0, '2026-04-24 04:58:13', '2026-04-24 04:58:13'),
(4, 'Duplicate Ad\r\n', 1, 0, '2026-04-24 04:58:13', '2026-04-24 04:58:13'),
(5, 'Item Sold or Not Available', 1, 0, '2026-04-24 04:58:38', '2026-04-24 04:58:38'),
(6, 'Other', 1, 0, '2026-04-24 04:58:38', '2026-04-24 04:58:38');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_search_history`
--

DROP TABLE IF EXISTS `tbl_search_history`;
CREATE TABLE IF NOT EXISTS `tbl_search_history` (
  `search_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint DEFAULT NULL,
  `query_for` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `query` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`search_id`)
) ENGINE=InnoDB AUTO_INCREMENT=82 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_search_history`
--

INSERT INTO `tbl_search_history` (`search_id`, `user_id`, `query_for`, `query`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(1, 1, 'product', 'men t shirt', 1, 0, '2026-04-13 08:33:46', '2026-04-13 08:33:46'),
(2, 1, 'product', 'blue jeans slim fit', 1, 0, '2026-04-13 08:33:46', '2026-04-13 08:33:46'),
(3, 1, 'product', 'nike running shoes', 1, 0, '2026-04-13 08:33:46', '2026-04-13 08:33:46'),
(4, 2, 'product', 'wireless earbuds under 2000', 1, 0, '2026-04-13 08:33:46', '2026-04-13 08:33:46'),
(5, 2, 'store', 'electronics store near me', 1, 0, '2026-04-13 08:33:46', '2026-04-13 08:33:46'),
(6, 2, 'product', 'iphone cover transparent', 1, 0, '2026-04-13 08:33:46', '2026-04-13 08:33:46'),
(7, 3, 'product', 'women summer dress floral', 1, 0, '2026-04-13 08:33:46', '2026-04-13 08:33:46'),
(8, 3, 'store', 'fashion boutique', 1, 0, '2026-04-13 08:33:46', '2026-04-13 08:33:46'),
(9, 4, 'product', 'black sneakers size 9', 1, 0, '2026-04-13 08:33:46', '2026-04-13 08:33:46'),
(10, 4, 'product', 'hoodie oversized', 1, 0, '2026-04-13 08:33:46', '2026-04-13 08:33:46'),
(11, 5, 'store', 'shoe store', 1, 0, '2026-04-13 08:33:46', '2026-04-13 08:33:46'),
(12, 5, 'product', 'formal shoes leather', 1, 0, '2026-04-13 08:33:46', '2026-04-13 08:33:46'),
(13, 6, 'product', 'smart watch waterproof', 1, 0, '2026-04-13 08:33:46', '2026-04-13 08:33:46'),
(14, 6, 'product', 'bluetooth speaker bass', 1, 0, '2026-04-13 08:33:46', '2026-04-13 08:33:46'),
(15, 1, 'store', 'Jay', 1, 0, '2026-04-13 12:34:56', '2026-04-13 12:34:56'),
(16, 1, 'product', 'Jeans', 1, 0, '2026-04-13 12:35:11', '2026-04-13 12:35:11'),
(17, 1, 'product', 'Jeans', 1, 0, '2026-04-13 16:12:35', '2026-04-13 16:12:35'),
(18, 1, 'product', 'H', 1, 0, '2026-04-13 16:12:56', '2026-04-13 16:12:56'),
(19, 1, 'product', 'H', 1, 0, '2026-04-13 16:13:24', '2026-04-13 16:13:24'),
(20, 1, 'product', 'H', 1, 0, '2026-04-13 16:13:45', '2026-04-13 16:13:45'),
(21, 1, 'product', 'Jeans', 1, 0, '2026-04-13 16:15:12', '2026-04-13 16:15:12'),
(22, 1, 'product', 'H', 1, 0, '2026-04-13 16:15:45', '2026-04-13 16:15:45'),
(23, 1, 'product', 'Handbag', 1, 0, '2026-04-13 16:15:59', '2026-04-13 16:15:59'),
(24, 1, 'product', 'He', 1, 0, '2026-04-13 16:16:11', '2026-04-13 16:16:11'),
(25, 1, 'product', 'H', 1, 0, '2026-04-13 16:16:20', '2026-04-13 16:16:20'),
(26, 1, 'product', 'H', 1, 0, '2026-04-13 16:16:43', '2026-04-13 16:16:43'),
(27, 1, 'product', 'H', 1, 0, '2026-04-13 16:17:32', '2026-04-13 16:17:32'),
(28, 1, 'product', 'H', 1, 0, '2026-04-13 17:17:46', '2026-04-13 17:17:46'),
(29, 1, 'product', 'H', 1, 0, '2026-04-13 17:18:29', '2026-04-13 17:18:29'),
(30, 1, 'product', 'H', 1, 0, '2026-04-13 17:23:44', '2026-04-13 17:23:44'),
(31, 1, 'product', 'H', 1, 0, '2026-04-13 17:24:53', '2026-04-13 17:24:53'),
(32, 1, 'product', 'H', 1, 0, '2026-04-13 17:26:01', '2026-04-13 17:26:01'),
(33, 1, 'product', 'H', 1, 0, '2026-04-13 17:27:00', '2026-04-13 17:27:00'),
(34, 1, 'product', 'H', 1, 0, '2026-04-13 17:37:03', '2026-04-13 17:37:03'),
(35, 1, 'product', 'H', 1, 0, '2026-04-13 17:37:14', '2026-04-13 17:37:14'),
(36, 1, 'product', 'H', 1, 0, '2026-04-13 17:39:20', '2026-04-13 17:39:20'),
(37, 1, 'product', 'H', 1, 0, '2026-04-13 17:43:03', '2026-04-13 17:43:03'),
(38, 1, 'product', 'H', 1, 0, '2026-04-13 17:43:37', '2026-04-13 17:43:37'),
(39, 1, 'product', 'H', 1, 0, '2026-04-13 17:44:01', '2026-04-13 17:44:01'),
(40, 1, 'product', 'H', 1, 0, '2026-04-13 17:45:53', '2026-04-13 17:45:53'),
(41, 1, 'product', 'H', 1, 0, '2026-04-13 17:46:06', '2026-04-13 17:46:06'),
(42, 1, 'store', 'H', 1, 0, '2026-04-13 17:47:15', '2026-04-13 17:47:15'),
(43, 1, 'store', 'H', 1, 0, '2026-04-13 17:47:52', '2026-04-13 17:47:52'),
(44, 1, 'product', '', 1, 0, '2026-04-14 09:12:19', '2026-04-14 09:12:19'),
(45, 1, 'product', '', 1, 0, '2026-04-14 09:12:28', '2026-04-14 09:12:28'),
(46, 1, 'product', '', 1, 0, '2026-04-14 09:12:45', '2026-04-14 09:12:45'),
(47, 1, 'product', '', 1, 0, '2026-04-14 09:14:00', '2026-04-14 09:14:00'),
(48, 1, 'product', '', 1, 0, '2026-04-14 09:14:07', '2026-04-14 09:14:07'),
(49, 1, 'product', '', 1, 0, '2026-04-14 09:14:12', '2026-04-14 09:14:12'),
(50, 1, 'product', '', 1, 0, '2026-04-14 09:15:29', '2026-04-14 09:15:29'),
(51, 1, 'product', '', 1, 0, '2026-04-14 09:15:34', '2026-04-14 09:15:34'),
(52, 1, 'product', '', 1, 0, '2026-04-14 09:16:51', '2026-04-14 09:16:51'),
(53, 1, 'product', '', 1, 0, '2026-04-14 09:16:57', '2026-04-14 09:16:57'),
(54, 1, 'product', '', 1, 0, '2026-04-14 09:17:00', '2026-04-14 09:17:00'),
(55, 1, 'product', '', 1, 0, '2026-04-14 09:17:02', '2026-04-14 09:17:02'),
(56, 1, 'product', '', 1, 0, '2026-04-15 12:01:48', '2026-04-15 12:01:48'),
(57, 1, 'product', '', 1, 0, '2026-04-15 12:03:44', '2026-04-15 12:03:44'),
(58, 1, 'product', '', 1, 0, '2026-04-15 12:04:12', '2026-04-15 12:04:12'),
(59, 1, 'product', '', 1, 0, '2026-04-15 12:04:51', '2026-04-15 12:04:51'),
(60, 1, 'product', '', 1, 0, '2026-04-15 12:05:45', '2026-04-15 12:05:45'),
(61, 1, 'product', '', 1, 0, '2026-04-15 12:05:59', '2026-04-15 12:05:59'),
(62, 1, 'product', '', 1, 0, '2026-04-15 12:07:18', '2026-04-15 12:07:18'),
(63, 1, 'product', '', 1, 0, '2026-04-15 12:13:28', '2026-04-15 12:13:28'),
(64, 1, 'product', '', 1, 0, '2026-04-15 12:16:31', '2026-04-15 12:16:31'),
(65, 1, 'product', '', 1, 0, '2026-04-15 12:16:39', '2026-04-15 12:16:39'),
(66, 1, 'product', '', 1, 0, '2026-04-15 12:17:03', '2026-04-15 12:17:03'),
(67, 1, 'product', '', 1, 0, '2026-04-15 12:19:00', '2026-04-15 12:19:00'),
(68, 1, 'product', '', 1, 0, '2026-04-15 12:25:48', '2026-04-15 12:25:48'),
(69, 1, 'product', '', 1, 0, '2026-04-15 12:27:19', '2026-04-15 12:27:19'),
(70, 12, 'product', '', 1, 0, '2026-04-16 16:34:29', '2026-04-16 16:34:29'),
(71, 12, 'product', '', 1, 0, '2026-04-16 16:34:54', '2026-04-16 16:34:54'),
(72, 12, 'product', '', 1, 0, '2026-04-16 16:35:11', '2026-04-16 16:35:11'),
(73, 12, 'product', '', 1, 0, '2026-04-16 16:35:16', '2026-04-16 16:35:16'),
(74, 12, 'product', '', 1, 0, '2026-04-16 16:35:46', '2026-04-16 16:35:46'),
(75, 12, 'product', '', 1, 0, '2026-04-16 16:35:59', '2026-04-16 16:35:59'),
(76, 12, 'product', '', 1, 0, '2026-04-16 16:36:03', '2026-04-16 16:36:03'),
(77, 12, 'product', '', 1, 0, '2026-04-16 16:36:14', '2026-04-16 16:36:14'),
(78, 12, 'product', '', 1, 0, '2026-04-16 16:36:21', '2026-04-16 16:36:21'),
(79, 12, 'product', '', 1, 0, '2026-04-16 16:36:26', '2026-04-16 16:36:26'),
(80, 12, 'product', '', 1, 0, '2026-04-16 16:36:29', '2026-04-16 16:36:29'),
(81, 12, 'product', '', 1, 0, '2026-04-16 16:48:06', '2026-04-16 16:48:06');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_user`
--

DROP TABLE IF EXISTS `tbl_user`;
CREATE TABLE IF NOT EXISTS `tbl_user` (
  `user_id` bigint NOT NULL AUTO_INCREMENT,
  `first_name` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `last_name` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `username` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `email` varchar(256) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `password` varchar(256) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `country_code` varchar(8) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `phone` varchar(16) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `profile_pic` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `lang_id` bigint DEFAULT '1',
  `location_name` varchar(256) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `current_latitude` decimal(16,14) NOT NULL,
  `current_longitude` decimal(16,14) NOT NULL,
  `is_verified` tinyint(1) NOT NULL DEFAULT '0',
  `is_active` tinyint(1) DEFAULT '1',
  `is_deleted` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_user`
--

INSERT INTO `tbl_user` (`user_id`, `first_name`, `last_name`, `username`, `email`, `password`, `country_code`, `phone`, `profile_pic`, `lang_id`, `location_name`, `current_latitude`, `current_longitude`, `is_verified`, `is_active`, `is_deleted`, `created_at`, `updated_at`) VALUES
(5, 'Mange', 'Jay', 'mjbhanu', 'jaymange263@gmail.com', 'baba327d241746ee0829e7e88117d4d5', '+91', '7016515225', NULL, 1, '', 0.00000000000000, 0.00000000000000, 1, 1, 0, '2026-04-24 10:44:30', '2026-04-24 11:59:28'),
(15, NULL, NULL, 'nehamange', 'jaymange52@gmail.com', '36af72130645c7fe73f5843539931c4b', '+91', '7203082056', NULL, 1, 'Ganeshji', 23.11514318413684, 72.54644682601138, 1, 1, 0, '2026-04-25 08:58:25', '2026-04-25 10:01:48'),
(16, 'Aarav', 'Patel', 'aaravpatel', 'aarav.patel@gmail.com', 'baba327d241746ee0829e7e88117d4d5', '+91', '9876543210', NULL, 1, 'Navrangpura, Ahmedabad', 23.03744000000000, 72.56600000000000, 1, 1, 0, '2026-01-05 03:40:00', '2026-04-20 04:40:00'),
(17, 'Neha', 'Shah', 'nehashah', 'neha.shah@gmail.com', '36af72130645c7fe73f5843539931c4b', '+91', '9876543211', NULL, 1, 'Adajan, Surat', 21.19450000000000, 72.79330000000000, 1, 1, 0, '2026-01-07 04:50:00', '2026-04-19 05:45:00'),
(18, 'Rohan', 'Mehta', 'rohanmehta', 'rohan.mehta@gmail.com', 'baba327d241746ee0829e7e88117d4d5', '+91', '9876543212', NULL, 1, 'Alkapuri, Vadodara', 22.31310000000000, 73.17470000000000, 1, 1, 0, '2026-01-08 06:05:00', '2026-04-18 04:10:00'),
(19, 'Priya', 'Desai', 'priyadesai', 'priya.desai@gmail.com', '36af72130645c7fe73f5843539931c4b', '+91', '9876543213', NULL, 1, 'Kalawad Road, Rajkot', 22.29160000000000, 70.79320000000000, 1, 1, 0, '2026-01-10 03:15:00', '2026-04-18 08:50:00'),
(20, 'Imran', 'Shaikh', 'imranshaikh', 'imran.shaikh@gmail.com', 'baba327d241746ee0829e7e88117d4d5', '+91', '9876543214', NULL, 1, 'Sector 21, Gandhinagar', 23.21560000000000, 72.63690000000000, 1, 1, 0, '2026-01-12 07:45:00', '2026-04-17 10:35:00'),
(21, 'Kavya', 'Joshi', 'kavyajoshi', 'kavya.joshi@gmail.com', '36af72130645c7fe73f5843539931c4b', '+91', '9876543215', NULL, 1, 'Andheri West, Mumbai', 19.13640000000000, 72.82760000000000, 1, 1, 0, '2026-01-14 06:40:00', '2026-04-16 06:55:00'),
(22, 'Vivek', 'Sharma', 'viveksharma', 'vivek.sharma@gmail.com', 'baba327d241746ee0829e7e88117d4d5', '+91', '9876543216', NULL, 1, 'Baner, Pune', 18.55900000000000, 73.78680000000000, 1, 1, 0, '2026-01-16 10:10:00', '2026-04-16 10:10:00');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_user_device`
--

DROP TABLE IF EXISTS `tbl_user_device`;
CREATE TABLE IF NOT EXISTS `tbl_user_device` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint DEFAULT NULL,
  `token` text,
  `device_token` text,
  `device_type` varchar(50) DEFAULT NULL,
  `device_name` varchar(100) DEFAULT NULL,
  `device_model` varchar(100) DEFAULT NULL,
  `os_version` varchar(50) DEFAULT NULL,
  `uuid` varchar(255) DEFAULT NULL,
  `ip` varchar(50) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb3;

--
-- Dumping data for table `tbl_user_device`
--

INSERT INTO `tbl_user_device` (`id`, `user_id`, `token`, `device_token`, `device_type`, `device_name`, `device_model`, `os_version`, `uuid`, `ip`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(18, 15, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxNSwiZW1haWwiOiJqYXltYW5nZTUyQGdtYWlsLmNvbSIsImlhdCI6MTc3NzEwOTI0MCwiZXhwIjoxNzc3MTk1NjQwfQ.yNBM6q0wo_ZW6itlQNqu6XtU0qPmyLzgVf1I-VPyFgM', 'ABCD', 'a', 'iPhone 17', 'iP17AJ', '7.7', '89ka56', '192.48.62.23', 1, 0, '2026-04-25 09:27:20', '2026-04-25 09:27:20');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_wishlist`
--

DROP TABLE IF EXISTS `tbl_wishlist`;
CREATE TABLE IF NOT EXISTS `tbl_wishlist` (
  `wishlist_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint DEFAULT NULL,
  `advertisement_id` bigint DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`wishlist_id`),
  UNIQUE KEY `user_id` (`user_id`,`advertisement_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbl_wishlist`
--

INSERT INTO `tbl_wishlist` (`wishlist_id`, `user_id`, `advertisement_id`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(1, 15, 1, 1, 0, '2026-04-25 12:02:04', '2026-04-25 12:02:04');

--
-- Constraints for dumped tables
--

--
-- Constraints for table `tbl_advertisement`
--
ALTER TABLE `tbl_advertisement`
  ADD CONSTRAINT `tbl_advertisement_ibfk_1` FOREIGN KEY (`sub_category_id`) REFERENCES `tbl_category` (`category_id`) ON DELETE RESTRICT ON UPDATE RESTRICT;

--
-- Constraints for table `tbl_category`
--
ALTER TABLE `tbl_category`
  ADD CONSTRAINT `tbl_category_ibfk_1` FOREIGN KEY (`parent_id`) REFERENCES `tbl_category` (`category_id`) ON DELETE RESTRICT ON UPDATE RESTRICT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
