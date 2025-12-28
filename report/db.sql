-- MySQL dump 10.13  Distrib 8.0.41, for Win64 (x86_64)
--
-- Host: localhost    Database: db_huyvivu
-- ------------------------------------------------------
-- Server version	8.4.4

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `banners`
--

DROP TABLE IF EXISTS `banners`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `banners` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `title` varchar(255) NOT NULL,
  `image_url` varchar(255) NOT NULL,
  `description` varchar(500) DEFAULT NULL,
  `display_order` int NOT NULL,
  `is_active` tinyint(1) NOT NULL,
  `start_date` datetime DEFAULT NULL,
  `end_date` datetime DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `banners`
--

LOCK TABLES `banners` WRITE;
/*!40000 ALTER TABLE `banners` DISABLE KEYS */;
INSERT INTO `banners` VALUES ('b647929f-e26e-11f0-ba44-50ebf6d46ff9','Hè rực rỡ Việt Nam','/banners/vietnam-summer.jpg','Ưu đãi tour biển đảo 2025',6,1,'2025-12-26 22:22:38','2026-03-26 22:22:38'),('b64798ea-e26e-11f0-ba44-50ebf6d46ff9','Săn mây Tây Bắc','/banners/taybac.jpg','Mùa lúa chín Mù Cang Chải',7,1,'2025-12-26 22:22:38','2026-03-26 22:22:38'),('b6479979-e26e-11f0-ba44-50ebf6d46ff9','Đà Nẵng vẫy gọi','/banners/danang-promo.jpg','Tặng vé buffet Bà Nà',8,1,'2025-12-26 22:22:38','2026-01-26 22:22:38'),('b64799d7-e26e-11f0-ba44-50ebf6d46ff9','Combo Phú Quốc','/banners/pq-combo.jpg','3N2Đ chỉ từ 3.990k',9,1,'2025-12-26 22:22:38','2026-02-26 22:22:38'),('b6479a31-e26e-11f0-ba44-50ebf6d46ff9','Du thuyền 5 sao','/banners/cruise.jpg','Mua 1 tặng 1 vé trẻ em',10,1,'2025-12-26 22:22:38','2026-01-26 22:22:38'),('c70c8f99-e26a-11f0-ba44-50ebf6d46ff9','Chào Hè 2025','/images/1766761995898-548844933.jpg','Giảm giá tour biển đảo',1,1,'2025-12-26 21:54:28','2026-03-26 21:54:28'),('c70c97c2-e26a-11f0-ba44-50ebf6d46ff9','Mùa Thu Vàng','/images/1766762008785-500409254.jpg','Khám phá mùa thu Nhật Bản',2,1,'2025-12-26 21:54:28','2026-03-26 21:54:28'),('c70c98a4-e26a-11f0-ba44-50ebf6d46ff9','Tết Sum Vầy','/images/1766762017369-884048454.jpg','Du xuân đón lộc',3,1,'2025-12-26 21:54:28','2026-03-26 21:54:28'),('c70c9904-e26a-11f0-ba44-50ebf6d46ff9','Flash Sale','/images/1766762025784-964995096.jpg','Giờ vàng giá sốc',4,1,'2025-12-26 21:54:28','2026-01-02 21:54:28'),('c70c9961-e26a-11f0-ba44-50ebf6d46ff9','Visa Châu Âu','/images/1766762038300-548988295.jpg','Đậu visa hoàn tiền',5,1,'2025-12-26 21:54:28','2026-06-26 21:54:28');
/*!40000 ALTER TABLE `banners` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `booking_tour`
--

DROP TABLE IF EXISTS `booking_tour`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `booking_tour` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `user_id` varchar(64) NOT NULL,
  `tour_id` varchar(64) NOT NULL,
  `departure_id` varchar(64) NOT NULL,
  `booking_date` datetime NOT NULL,
  `adult_quantity` int NOT NULL,
  `child_quantity` int NOT NULL,
  `toddler_quantity` int NOT NULL,
  `infant_quantity` int NOT NULL,
  `total_price` decimal(18,2) NOT NULL,
  `discount_amount` decimal(18,2) DEFAULT NULL,
  `final_price` decimal(18,2) NOT NULL,
  `voucher_id` varchar(64) DEFAULT NULL,
  `payment_id` varchar(64) NOT NULL,
  `status` varchar(50) NOT NULL,
  `note` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_booking_tour_departure_id` (`departure_id`),
  KEY `IX_booking_tour_payment_id` (`payment_id`),
  KEY `IX_booking_tour_tour_id` (`tour_id`),
  KEY `IX_booking_tour_user_id` (`user_id`),
  KEY `IX_booking_tour_voucher_id` (`voucher_id`),
  CONSTRAINT `booking_tour_ibfk_10` FOREIGN KEY (`payment_id`) REFERENCES `payments` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `booking_tour_ibfk_6` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `booking_tour_ibfk_7` FOREIGN KEY (`tour_id`) REFERENCES `tour` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `booking_tour_ibfk_8` FOREIGN KEY (`departure_id`) REFERENCES `tour_departures` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `booking_tour_ibfk_9` FOREIGN KEY (`voucher_id`) REFERENCES `vouchers` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `booking_tour`
--

LOCK TABLES `booking_tour` WRITE;
/*!40000 ALTER TABLE `booking_tour` DISABLE KEYS */;
INSERT INTO `booking_tour` VALUES ('3563f6f9-da24-4c3f-8a06-7328e7f8852c','26f757e4-64df-4d5a-9917-3567a563bb6c','b63f2690-e26e-11f0-ba44-50ebf6d46ff9','b63f5275-e26e-11f0-ba44-50ebf6d46ff9','2025-12-27 04:08:11',1,0,0,0,3500000.00,0.00,3500000.00,NULL,'88b36455-4638-456e-a23d-c829007d54ab','Confirmed',NULL),('6ff62df1-4f76-46bd-8bc5-aef160be3e34','26f757e4-64df-4d5a-9917-3567a563bb6c','b63f26a1-e26e-11f0-ba44-50ebf6d46ff9','b63f5283-e26e-11f0-ba44-50ebf6d46ff9','2025-12-27 04:09:40',1,0,0,0,2500000.00,0.00,2500000.00,NULL,'869be81e-dfed-4791-88ad-7c65121994d6','Confirmed',NULL),('99e7b28a-05a6-402d-9811-661eeeef7847','26f757e4-64df-4d5a-9917-3567a563bb6c','b63f2690-e26e-11f0-ba44-50ebf6d46ff9','b63f5275-e26e-11f0-ba44-50ebf6d46ff9','2025-12-26 23:27:35',1,0,0,0,3500000.00,10.00,3499990.00,'b6481109-e26e-11f0-ba44-50ebf6d46ff9','2be499b7-29ac-4a8d-b627-268817c68d9f','Pending',NULL),('f2fb658b-14bc-4f48-bbeb-b8c48496cb4a','26f757e4-64df-4d5a-9917-3567a563bb6c','b63f26a1-e26e-11f0-ba44-50ebf6d46ff9','b63f5283-e26e-11f0-ba44-50ebf6d46ff9','2025-12-27 08:31:02',1,0,0,0,2800000.00,90.00,2799910.00,'f3220e33-2c1f-4238-9b18-ec4ec59b8836','559883bf-9a88-4094-bb2d-f8d3c6c54296','Pending',NULL),('f4afa4fd-87a1-4e97-b73a-7ad56f4fbe2f','26f757e4-64df-4d5a-9917-3567a563bb6c','b63f2690-e26e-11f0-ba44-50ebf6d46ff9','b63f5275-e26e-11f0-ba44-50ebf6d46ff9','2025-12-27 09:07:52',1,0,0,0,3500000.00,90.00,3499910.00,'f3220e33-2c1f-4238-9b18-ec4ec59b8836','a5b3bd61-69b8-4f2e-a525-bc0e760c4491','Confirmed',NULL);
/*!40000 ALTER TABLE `booking_tour` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `combo`
--

DROP TABLE IF EXISTS `combo`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `combo` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `name` varchar(255) NOT NULL,
  `description` varchar(512) NOT NULL,
  `discount_type` varchar(100) NOT NULL,
  `discount_value` decimal(18,2) NOT NULL,
  `start_date` datetime NOT NULL,
  `end_date` datetime NOT NULL,
  `status` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `combo`
--

LOCK TABLES `combo` WRITE;
/*!40000 ALTER TABLE `combo` DISABLE KEYS */;
/*!40000 ALTER TABLE `combo` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `combo_booking_items`
--

DROP TABLE IF EXISTS `combo_booking_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `combo_booking_items` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `combo_booking_id` varchar(64) NOT NULL,
  `item_type` varchar(100) NOT NULL,
  `item_id` varchar(64) NOT NULL,
  `unit_price` decimal(18,2) NOT NULL,
  `quantity` int NOT NULL,
  `total_price` decimal(18,2) NOT NULL,
  `status` varchar(50) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_combo_booking_items_combo_booking_id` (`combo_booking_id`),
  CONSTRAINT `combo_booking_items_ibfk_1` FOREIGN KEY (`combo_booking_id`) REFERENCES `combo_bookings` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `combo_booking_items`
--

LOCK TABLES `combo_booking_items` WRITE;
/*!40000 ALTER TABLE `combo_booking_items` DISABLE KEYS */;
/*!40000 ALTER TABLE `combo_booking_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `combo_bookings`
--

DROP TABLE IF EXISTS `combo_bookings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `combo_bookings` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `combo_id` varchar(64) NOT NULL,
  `user_id` varchar(64) NOT NULL,
  `booking_date` datetime NOT NULL,
  `total_price` decimal(18,2) NOT NULL,
  `discount_amount` decimal(18,2) DEFAULT NULL,
  `final_price` decimal(18,2) NOT NULL,
  `voucher_id` varchar(64) DEFAULT NULL,
  `payment_id` varchar(64) NOT NULL,
  `status` varchar(50) NOT NULL,
  `notes` varchar(512) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_combo_bookings_combo_id` (`combo_id`),
  KEY `IX_combo_bookings_payment_id` (`payment_id`),
  KEY `IX_combo_bookings_user_id` (`user_id`),
  KEY `IX_combo_bookings_voucher_id` (`voucher_id`),
  CONSTRAINT `combo_bookings_ibfk_5` FOREIGN KEY (`combo_id`) REFERENCES `combo` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `combo_bookings_ibfk_6` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `combo_bookings_ibfk_7` FOREIGN KEY (`voucher_id`) REFERENCES `vouchers` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `combo_bookings_ibfk_8` FOREIGN KEY (`payment_id`) REFERENCES `payments` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `combo_bookings`
--

LOCK TABLES `combo_bookings` WRITE;
/*!40000 ALTER TABLE `combo_bookings` DISABLE KEYS */;
/*!40000 ALTER TABLE `combo_bookings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `combo_items`
--

DROP TABLE IF EXISTS `combo_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `combo_items` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `combo_id` varchar(64) NOT NULL,
  `item_type` varchar(100) NOT NULL,
  `item_id` varchar(64) NOT NULL,
  `quantity` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_combo_items_combo_id` (`combo_id`),
  CONSTRAINT `combo_items_ibfk_1` FOREIGN KEY (`combo_id`) REFERENCES `combo` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `combo_items`
--

LOCK TABLES `combo_items` WRITE;
/*!40000 ALTER TABLE `combo_items` DISABLE KEYS */;
/*!40000 ALTER TABLE `combo_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `contacts`
--

DROP TABLE IF EXISTS `contacts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `contacts` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `message` varchar(512) NOT NULL,
  `status` varchar(50) NOT NULL,
  `createdAt` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `contacts`
--

LOCK TABLES `contacts` WRITE;
/*!40000 ALTER TABLE `contacts` DISABLE KEYS */;
INSERT INTO `contacts` VALUES ('b6488caa-e26e-11f0-ba44-50ebf6d46ff9','Chị Lan','lan@test.vn','0912345678','Tư vấn tour đi Côn Đảo tháng 7.','New','2025-12-26 22:22:38'),('b6489208-e26e-11f0-ba44-50ebf6d46ff9','Anh Minh','minh@test.vn','0987654321','Báo giá thuê xe 29 chỗ đi Mộc Châu.','Processing','2025-12-26 22:22:38'),('b64892b5-e26e-11f0-ba44-50ebf6d46ff9','Công ty ABC','hr@abc.vn','0243999999','Cần tổ chức Teambuilding bãi biển.','New','2025-12-26 22:22:38'),('b6489319-e26e-11f0-ba44-50ebf6d46ff9','Em Hoa','hoa@test.vn','0966666666','Vé Bà Nà Hills trẻ em tính thế nào?','Replied','2025-12-26 22:22:38'),('b6489370-e26e-11f0-ba44-50ebf6d46ff9','Bác Hùng','hung@test.vn','0911112222','Tour người cao tuổi đi Huế.','Resolved','2025-12-26 22:22:38'),('c70d8453-e26a-11f0-ba44-50ebf6d46ff9','Nguyễn A','a@test.com','0911111111','Tư vấn giúp tôi tour Nhật.','New','2025-12-26 21:54:28'),('c70d886c-e26a-11f0-ba44-50ebf6d46ff9','Trần B','b@test.com','0922222222','Báo giá tour đoàn 50 khách.','Processing','2025-12-26 21:54:28'),('c70d8924-e26a-11f0-ba44-50ebf6d46ff9','Lê C','c@test.com','0933333333','Xin lịch khởi hành tháng 6.','Replied','2025-12-26 21:54:28'),('c70d8978-e26a-11f0-ba44-50ebf6d46ff9','Phạm D','d@test.com','0944444444','Tôi muốn hủy đặt chỗ.','Resolved','2025-12-26 21:54:28'),('c70d89ce-e26a-11f0-ba44-50ebf6d46ff9','Hoàng E','e@test.com','0955555555','Có tour đi Mỹ không?','New','2025-12-26 21:54:28');
/*!40000 ALTER TABLE `contacts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `destinations`
--

DROP TABLE IF EXISTS `destinations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `destinations` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `name` varchar(100) NOT NULL,
  `region_id` varchar(64) NOT NULL,
  `description` varchar(512) DEFAULT NULL,
  `image` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `IX_destinations_name` (`name`),
  KEY `IX_destinations_region_id` (`region_id`),
  CONSTRAINT `destinations_ibfk_1` FOREIGN KEY (`region_id`) REFERENCES `regions` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `destinations`
--

LOCK TABLES `destinations` WRITE;
/*!40000 ALTER TABLE `destinations` DISABLE KEYS */;
INSERT INTO `destinations` VALUES ('b63e5a23-e26e-11f0-ba44-50ebf6d46ff9','Vịnh Hạ Long','b63dff4f-e26e-11f0-ba44-50ebf6d46ff9','Di sản thiên nhiên thế giới với hàng nghìn đảo đá vôi.','/images/1766762642627-252133488.jpg'),('b63e5a38-e26e-11f0-ba44-50ebf6d46ff9','Sa Pa','b63dff4f-e26e-11f0-ba44-50ebf6d46ff9','Thị trấn trong sương, nơi gặp gỡ đất trời.','/images/1766762684962-614308718.jpg'),('b63e5a3b-e26e-11f0-ba44-50ebf6d46ff9','Đà Nẵng','b63dff65-e26e-11f0-ba44-50ebf6d46ff9','Thành phố đáng sống nhất Việt Nam.','/images/1766762842592-186133617.jpg'),('b63e5a3c-e26e-11f0-ba44-50ebf6d46ff9','Đà Lạt','b63dff65-e26e-11f0-ba44-50ebf6d46ff9','Thành phố ngàn hoa, điểm đến lãng mạn.','/images/1766762856312-276367301.jpg'),('b63e5a40-e26e-11f0-ba44-50ebf6d46ff9','Phú Quốc','b63dff6a-e26e-11f0-ba44-50ebf6d46ff9','Đảo Ngọc thiên đường nghỉ dưỡng.','/images/1766762966375-216190978.png'),('c6ffd2a8-e26a-11f0-ba44-50ebf6d46ff9','Tokyo','c6ff8e2a-e26a-11f0-ba44-50ebf6d46ff9','Thủ đô Nhật Bản, nơi giao thoa giữa truyền thống và tương lai.','/images/1766761617450-138686419.jpg'),('c6ffd2be-e26a-11f0-ba44-50ebf6d46ff9','Bangkok','c6ff8e3f-e26a-11f0-ba44-50ebf6d46ff9','Thành phố của những ngôi chùa vàng và thiên đường mua sắm.','/images/1766761651418-152239774.jpg'),('c6ffd2c7-e26a-11f0-ba44-50ebf6d46ff9','Paris','c6ff8e43-e26a-11f0-ba44-50ebf6d46ff9','Kinh đô ánh sáng, nổi tiếng với tháp Eiffel và bảo tàng Louvre.','/images/1766761686579-798612807.jpg'),('c6ffd2c9-e26a-11f0-ba44-50ebf6d46ff9','New York','c6ff8e45-e26a-11f0-ba44-50ebf6d46ff9','Thành phố không bao giờ ngủ, trung tâm tài chính thế giới.','/images/1766761719688-541898176.jpg'),('c6ffd2cd-e26a-11f0-ba44-50ebf6d46ff9','Sydney','c6ff8e48-e26a-11f0-ba44-50ebf6d46ff9','Thành phố cảng biểu tượng với Nhà hát Con Sò.','/images/1766761746226-226829349.jpg');
/*!40000 ALTER TABLE `destinations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `favorite_tours`
--

DROP TABLE IF EXISTS `favorite_tours`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `favorite_tours` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `user_id` varchar(64) NOT NULL,
  `tour_id` varchar(64) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  KEY `tour_id` (`tour_id`),
  CONSTRAINT `favorite_tours_ibfk_3` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `favorite_tours_ibfk_4` FOREIGN KEY (`tour_id`) REFERENCES `tour` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `favorite_tours`
--

LOCK TABLES `favorite_tours` WRITE;
/*!40000 ALTER TABLE `favorite_tours` DISABLE KEYS */;
INSERT INTO `favorite_tours` VALUES ('593d2754-4add-4e41-8c05-9ac4aa1634b0','26f757e4-64df-4d5a-9917-3567a563bb6c','b63f26a1-e26e-11f0-ba44-50ebf6d46ff9'),('6a5c4077-5aee-42db-a6e9-8cee8f288e4f','26f757e4-64df-4d5a-9917-3567a563bb6c','b63f2690-e26e-11f0-ba44-50ebf6d46ff9'),('93385942-262f-4db0-9d6c-d7648f59eacc','26f757e4-64df-4d5a-9917-3567a563bb6c','b63f26a3-e26e-11f0-ba44-50ebf6d46ff9'),('c70e7ea3-e26a-11f0-ba44-50ebf6d46ff9','c6ff263a-e26a-11f0-ba44-50ebf6d46ff9','c7009f80-e26a-11f0-ba44-50ebf6d46ff9'),('c70e828a-e26a-11f0-ba44-50ebf6d46ff9','c6ff263a-e26a-11f0-ba44-50ebf6d46ff9','c7009f97-e26a-11f0-ba44-50ebf6d46ff9'),('c70e837b-e26a-11f0-ba44-50ebf6d46ff9','c6ff3b7e-e26a-11f0-ba44-50ebf6d46ff9','c7009f92-e26a-11f0-ba44-50ebf6d46ff9'),('c70e842d-e26a-11f0-ba44-50ebf6d46ff9','c6ff3b7e-e26a-11f0-ba44-50ebf6d46ff9','c7009f9d-e26a-11f0-ba44-50ebf6d46ff9'),('c70e84dc-e26a-11f0-ba44-50ebf6d46ff9','c6ff3bb0-e26a-11f0-ba44-50ebf6d46ff9','c7009f9a-e26a-11f0-ba44-50ebf6d46ff9'),('e27ed563-f404-4b55-b61d-d12c38cfe29b','26f757e4-64df-4d5a-9917-3567a563bb6c','b63f26a5-e26e-11f0-ba44-50ebf6d46ff9');
/*!40000 ALTER TABLE `favorite_tours` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `guides`
--

DROP TABLE IF EXISTS `guides`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `guides` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `user_id` varchar(64) NOT NULL,
  `experience_years` int NOT NULL,
  `languages` varchar(100) NOT NULL,
  `bio` varchar(512) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_guides_user_id` (`user_id`),
  CONSTRAINT `guides_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `guides`
--

LOCK TABLES `guides` WRITE;
/*!40000 ALTER TABLE `guides` DISABLE KEYS */;
INSERT INTO `guides` VALUES ('c7010ef8-e26a-11f0-ba44-50ebf6d46ff9','c6ff3ba7-e26a-11f0-ba44-50ebf6d46ff9',5,'Tiếng Nhật, Tiếng Anh','Chuyên tuyến Đông Bắc Á, nhiệt tình.'),('c7010f0b-e26a-11f0-ba44-50ebf6d46ff9','c6ff3bac-e26a-11f0-ba44-50ebf6d46ff9',8,'Tiếng Pháp, Tiếng Anh','Am hiểu văn hóa Châu Âu, kiến thức lịch sử sâu rộng.'),('c7010f10-e26a-11f0-ba44-50ebf6d46ff9','c6ff263a-e26a-11f0-ba44-50ebf6d46ff9',3,'Tiếng Trung','Hướng dẫn viên trẻ năng động (User này đóng vai guide).'),('c7010f13-e26a-11f0-ba44-50ebf6d46ff9','c6ff3b7e-e26a-11f0-ba44-50ebf6d46ff9',4,'Tiếng Thái','Vui vẻ, hoạt bát (User này đóng vai guide).'),('c7010f17-e26a-11f0-ba44-50ebf6d46ff9','c6ff3bb0-e26a-11f0-ba44-50ebf6d46ff9',10,'Tiếng Anh','Chuyên gia tuyến Mỹ - Úc (User này đóng vai guide).');
/*!40000 ALTER TABLE `guides` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payments`
--

DROP TABLE IF EXISTS `payments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payments` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `user_id` varchar(64) NOT NULL,
  `amount` decimal(18,2) NOT NULL,
  `method` varchar(100) NOT NULL,
  `status` varchar(50) NOT NULL,
  `transaction_code` varchar(100) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_payments_user_id` (`user_id`),
  CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payments`
--

LOCK TABLES `payments` WRITE;
/*!40000 ALTER TABLE `payments` DISABLE KEYS */;
INSERT INTO `payments` VALUES ('2be499b7-29ac-4a8d-b627-268817c68d9f','26f757e4-64df-4d5a-9917-3567a563bb6c',3499990.00,'ZaloPay','Completed','HVV344433','2025-12-26 23:27:35','2025-12-26 23:42:52'),('559883bf-9a88-4094-bb2d-f8d3c6c54296','26f757e4-64df-4d5a-9917-3567a563bb6c',2799910.00,'ZaloPay','Pending','HVV662261','2025-12-27 08:31:02','2025-12-27 08:31:02'),('869be81e-dfed-4791-88ad-7c65121994d6','26f757e4-64df-4d5a-9917-3567a563bb6c',2500000.00,'QR Code','Pending','HVV486128','2025-12-27 04:09:40','2025-12-27 04:09:40'),('87c4c80f-d7f1-4179-8f3d-8d6ed101663e','26f757e4-64df-4d5a-9917-3567a563bb6c',3499990.00,'ZaloPay','Pending','HVV978499','2025-12-27 08:26:08','2025-12-27 08:26:08'),('88b36455-4638-456e-a23d-c829007d54ab','26f757e4-64df-4d5a-9917-3567a563bb6c',3500000.00,'ZaloPay','Pending','HVV640074','2025-12-27 04:08:11','2025-12-27 04:08:11'),('a5b3bd61-69b8-4f2e-a525-bc0e760c4491','26f757e4-64df-4d5a-9917-3567a563bb6c',3499910.00,'ZaloPay','Pending','HVV521646','2025-12-27 09:07:52','2025-12-27 09:07:52'),('c70ff8e0-e26a-11f0-ba44-50ebf6d46ff9','c6ff263a-e26a-11f0-ba44-50ebf6d46ff9',1000000.00,'Momo','Completed','MOMO123','2025-12-26 21:54:28','2025-12-26 21:54:28'),('c70ffea8-e26a-11f0-ba44-50ebf6d46ff9','c6ff3b7e-e26a-11f0-ba44-50ebf6d46ff9',5000000.00,'Visa','Pending','VISA456','2025-12-26 21:54:28','2025-12-26 21:54:28'),('c70fff88-e26a-11f0-ba44-50ebf6d46ff9','c6ff3ba7-e26a-11f0-ba44-50ebf6d46ff9',200000.00,'Cash','Completed','CASH789','2025-12-26 21:54:28','2025-12-26 21:54:28'),('c7100029-e26a-11f0-ba44-50ebf6d46ff9','c6ff3bac-e26a-11f0-ba44-50ebf6d46ff9',0.00,'Bank Transfer','Failed','BANK000','2025-12-26 21:54:28','2025-12-26 21:54:28'),('c71000bf-e26a-11f0-ba44-50ebf6d46ff9','c6ff263a-e26a-11f0-ba44-50ebf6d46ff9',1500000.00,'Momo','Refunded','MOMO999','2025-12-26 21:54:28','2025-12-26 21:54:28');
/*!40000 ALTER TABLE `payments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `regions`
--

DROP TABLE IF EXISTS `regions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `regions` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `name` varchar(255) NOT NULL,
  `description` varchar(512) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `IX_regions_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `regions`
--

LOCK TABLES `regions` WRITE;
/*!40000 ALTER TABLE `regions` DISABLE KEYS */;
INSERT INTO `regions` VALUES ('b63dff4f-e26e-11f0-ba44-50ebf6d46ff9','Miền Bắc','Vẻ đẹp hùng vĩ của núi rừng Tây Bắc và Vịnh Hạ Long.'),('b63dff65-e26e-11f0-ba44-50ebf6d46ff9','Miền Trung','Con đường di sản, những bãi biển xanh ngắt và hang động kỳ vĩ.'),('b63dff6a-e26e-11f0-ba44-50ebf6d46ff9','Miền Nam','Vùng đất phương Nam hào sảng, chợ nổi và biển đảo.'),('c6ff8e2a-e26a-11f0-ba44-50ebf6d46ff9','Đông Bắc Á','Vùng đất của văn hóa Á Đông đặc sắc: Nhật Bản, Hàn Quốc, Trung Quốc.'),('c6ff8e3f-e26a-11f0-ba44-50ebf6d46ff9','Đông Nam Á','Thiên đường nhiệt đới với biển xanh và nụ cười thân thiện.'),('c6ff8e43-e26a-11f0-ba44-50ebf6d46ff9','Châu Âu','Cái nôi của văn minh phương Tây, kiến trúc cổ kính và lãng mạn.'),('c6ff8e45-e26a-11f0-ba44-50ebf6d46ff9','Bắc Mỹ','Vùng đất của sự tự do, hiện đại và thiên nhiên hùng vĩ.'),('c6ff8e48-e26a-11f0-ba44-50ebf6d46ff9','Châu Úc','Lục địa đảo với hệ sinh thái độc đáo và những thành phố cảng xinh đẹp.');
/*!40000 ALTER TABLE `regions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `rooms_hotel`
--

DROP TABLE IF EXISTS `rooms_hotel`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `rooms_hotel` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `service_hotel_id` varchar(64) NOT NULL,
  `room_type` varchar(100) NOT NULL,
  `bed_type` varchar(100) NOT NULL,
  `quantity` int NOT NULL,
  `price` decimal(18,2) NOT NULL,
  `status` varchar(50) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_rooms_hotel_service_hotel_id` (`service_hotel_id`),
  CONSTRAINT `rooms_hotel_ibfk_1` FOREIGN KEY (`service_hotel_id`) REFERENCES `service_hotel` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `rooms_hotel`
--

LOCK TABLES `rooms_hotel` WRITE;
/*!40000 ALTER TABLE `rooms_hotel` DISABLE KEYS */;
INSERT INTO `rooms_hotel` VALUES ('c70af690-e26a-11f0-ba44-50ebf6d46ff9','c709e7b4-e26a-11f0-ba44-50ebf6d46ff9','Deluxe','King Bed',10,5000000.00,'Available'),('c70b06d1-e26a-11f0-ba44-50ebf6d46ff9','c709e7b4-e26a-11f0-ba44-50ebf6d46ff9','Suite','Super King',5,8000000.00,'Available'),('c70b0907-e26a-11f0-ba44-50ebf6d46ff9','c709e7b4-e26a-11f0-ba44-50ebf6d46ff9','Twin','2 Single Beds',15,4500000.00,'Available'),('c70b0a64-e26a-11f0-ba44-50ebf6d46ff9','c709e7b4-e26a-11f0-ba44-50ebf6d46ff9','Family','2 King Beds',3,10000000.00,'Booked'),('c70b0bc3-e26a-11f0-ba44-50ebf6d46ff9','c709e7b4-e26a-11f0-ba44-50ebf6d46ff9','Standard','Queen Bed',20,3000000.00,'Available');
/*!40000 ALTER TABLE `rooms_hotel` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `service_booking_detail`
--

DROP TABLE IF EXISTS `service_booking_detail`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `service_booking_detail` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `service_booking_id` varchar(64) NOT NULL,
  `service_item_id` varchar(64) NOT NULL,
  `description` varchar(512) DEFAULT NULL,
  `quantity` int NOT NULL,
  `unit_price` decimal(18,2) NOT NULL,
  `total_price` decimal(18,2) NOT NULL,
  `status` varchar(50) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_service_booking_detail_service_booking_id` (`service_booking_id`),
  CONSTRAINT `service_booking_detail_ibfk_1` FOREIGN KEY (`service_booking_id`) REFERENCES `service_bookings` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `service_booking_detail`
--

LOCK TABLES `service_booking_detail` WRITE;
/*!40000 ALTER TABLE `service_booking_detail` DISABLE KEYS */;
/*!40000 ALTER TABLE `service_booking_detail` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `service_bookings`
--

DROP TABLE IF EXISTS `service_bookings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `service_bookings` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `user_id` varchar(64) NOT NULL,
  `service_type_id` varchar(64) NOT NULL,
  `booking_date` datetime NOT NULL,
  `start_date` datetime NOT NULL,
  `end_date` datetime NOT NULL,
  `quantity` int NOT NULL,
  `total_price` decimal(18,2) NOT NULL,
  `discount_amount` decimal(18,2) DEFAULT NULL,
  `final_price` decimal(18,2) NOT NULL,
  `voucher_id` varchar(64) DEFAULT NULL,
  `payment_id` varchar(64) NOT NULL,
  `status` varchar(50) NOT NULL,
  `notes` varchar(512) DEFAULT NULL,
  `serviceid` varchar(64) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_service_bookings_payment_id` (`payment_id`),
  KEY `IX_service_bookings_service_type_id` (`service_type_id`),
  KEY `IX_service_bookings_serviceid` (`serviceid`),
  KEY `IX_service_bookings_user_id` (`user_id`),
  KEY `IX_service_bookings_voucher_id` (`voucher_id`),
  CONSTRAINT `service_bookings_ibfk_10` FOREIGN KEY (`serviceid`) REFERENCES `services` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `service_bookings_ibfk_6` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `service_bookings_ibfk_7` FOREIGN KEY (`service_type_id`) REFERENCES `service_type` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `service_bookings_ibfk_8` FOREIGN KEY (`voucher_id`) REFERENCES `vouchers` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `service_bookings_ibfk_9` FOREIGN KEY (`payment_id`) REFERENCES `payments` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `service_bookings`
--

LOCK TABLES `service_bookings` WRITE;
/*!40000 ALTER TABLE `service_bookings` DISABLE KEYS */;
/*!40000 ALTER TABLE `service_bookings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `service_hotel`
--

DROP TABLE IF EXISTS `service_hotel`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `service_hotel` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `service_id` varchar(64) NOT NULL,
  `stars` int NOT NULL,
  `address` varchar(255) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `checkInTime` time NOT NULL,
  `checkOutTime` time NOT NULL,
  `amenities` varchar(512) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_service_hotel_service_id` (`service_id`),
  CONSTRAINT `service_hotel_ibfk_1` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `service_hotel`
--

LOCK TABLES `service_hotel` WRITE;
/*!40000 ALTER TABLE `service_hotel` DISABLE KEYS */;
INSERT INTO `service_hotel` VALUES ('b64646ac-e26e-11f0-ba44-50ebf6d46ff9','b645b359-e26e-11f0-ba44-50ebf6d46ff9',5,'Đảo Rều','Hạ Long','14:00:00','12:00:00','Bể bơi 4 mùa, Spa'),('c709e7b4-e26a-11f0-ba44-50ebf6d46ff9','c7017cf1-e26a-11f0-ba44-50ebf6d46ff9',5,'Số 8 Đỗ Đức Dục','Hà Nội','14:00:00','12:00:00','Bể bơi, Gym, Spa, Casino'),('c709ed04-e26a-11f0-ba44-50ebf6d46ff9','c7017d00-e26a-11f0-ba44-50ebf6d46ff9',4,'Ảo - Dữ liệu test','HCM','14:00:00','12:00:00','Wifi'),('c709edfb-e26a-11f0-ba44-50ebf6d46ff9','c7017d04-e26a-11f0-ba44-50ebf6d46ff9',3,'Ảo - Dữ liệu test','Đà Nẵng','14:00:00','12:00:00','Ăn sáng'),('c709ee8f-e26a-11f0-ba44-50ebf6d46ff9','c7017d05-e26a-11f0-ba44-50ebf6d46ff9',5,'Ảo - Dữ liệu test','Nha Trang','14:00:00','12:00:00','Biển riêng'),('c709ef23-e26a-11f0-ba44-50ebf6d46ff9','c7017d08-e26a-11f0-ba44-50ebf6d46ff9',2,'Ảo - Dữ liệu test','Đà Lạt','14:00:00','12:00:00','Gần chợ');
/*!40000 ALTER TABLE `service_hotel` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `service_images`
--

DROP TABLE IF EXISTS `service_images`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `service_images` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `service_id` varchar(64) NOT NULL,
  `image_url` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_service_images_service_id` (`service_id`),
  CONSTRAINT `service_images_ibfk_1` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `service_images`
--

LOCK TABLES `service_images` WRITE;
/*!40000 ALTER TABLE `service_images` DISABLE KEYS */;
INSERT INTO `service_images` VALUES ('060638ac-eba3-46d3-a700-b6b96ea88844','b645c595-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763218828-168220636.png'),('0d316fde-adc7-48ed-8f62-fc02d9e06c55','c7017cf1-e26a-11f0-ba44-50ebf6d46ff9','/images/1766763185613-211921175.jpg'),('2f1c7119-5589-4e3d-8a27-50186b7f6684','b645c595-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763218845-825904895.png'),('36ef676c-7d34-4988-b88c-4aedc4b86b54','b645c595-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763218832-958004332.png'),('4b8283b5-0a2e-44b1-b535-45d529eb632e','b645c595-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763218825-170887893.png'),('5f20f820-1741-4ae4-a0ff-1b5f0ba35c3f','b645c595-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763218830-63118585.png'),('7c2cb0fd-4b04-48db-90cd-f762dd90d100','b645c595-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763218848-66526009.png'),('988e231c-14ba-4835-a00b-e7f38f7b459e','b645c595-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763218841-368265427.png'),('ad4f5fe1-3116-4b5f-9946-3ad14a3046cb','c7017cf1-e26a-11f0-ba44-50ebf6d46ff9','/images/1766763185611-319810169.jpg'),('b646f70f-e26e-11f0-ba44-50ebf6d46ff9','b645b359-e26e-11f0-ba44-50ebf6d46ff9','/images/services/vinpearl-hl.jpg'),('b647025a-e26e-11f0-ba44-50ebf6d46ff9','b645c179-e26e-11f0-ba44-50ebf6d46ff9','/images/services/fansipan-ticket.jpg'),('b6470572-e26e-11f0-ba44-50ebf6d46ff9','b645c410-e26e-11f0-ba44-50ebf6d46ff9','/images/services/bamboo-plane.jpg'),('b64706e0-e26e-11f0-ba44-50ebf6d46ff9','b645c595-e26e-11f0-ba44-50ebf6d46ff9','/images/services/dalat-bike.jpg'),('b6470854-e26e-11f0-ba44-50ebf6d46ff9','b645c6ed-e26e-11f0-ba44-50ebf6d46ff9','/images/services/vinwonders-ha.jpg'),('c70b8bf9-e26a-11f0-ba44-50ebf6d46ff9','c7017cf1-e26a-11f0-ba44-50ebf6d46ff9','/images/services/hotel1.jpg'),('c70b90c4-e26a-11f0-ba44-50ebf6d46ff9','c7017d00-e26a-11f0-ba44-50ebf6d46ff9','/images/services/plane1.jpg'),('c70b9191-e26a-11f0-ba44-50ebf6d46ff9','c7017d04-e26a-11f0-ba44-50ebf6d46ff9','/images/services/ticket1.jpg'),('c70b9211-e26a-11f0-ba44-50ebf6d46ff9','c7017d05-e26a-11f0-ba44-50ebf6d46ff9','/images/services/car1.jpg'),('c70b9290-e26a-11f0-ba44-50ebf6d46ff9','c7017d08-e26a-11f0-ba44-50ebf6d46ff9','/images/services/visa1.jpg'),('ca62cb23-90e2-4060-987a-c6bad1c2d660','b645c595-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763218834-891026497.png'),('dc7ed057-221b-4f75-a961-98ddb558bfd9','c7017cf1-e26a-11f0-ba44-50ebf6d46ff9','/images/1766763185614-346916347.jpg'),('fcc974c5-49f7-4a3b-8d33-5be4550663b2','c7017cf1-e26a-11f0-ba44-50ebf6d46ff9','/images/1766763185617-971812437.jpg');
/*!40000 ALTER TABLE `service_images` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `service_item_images`
--

DROP TABLE IF EXISTS `service_item_images`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `service_item_images` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `service_id` varchar(64) NOT NULL,
  `item_id` varchar(64) NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_service_item_images_service_id` (`service_id`),
  CONSTRAINT `service_item_images_ibfk_1` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `service_item_images`
--

LOCK TABLES `service_item_images` WRITE;
/*!40000 ALTER TABLE `service_item_images` DISABLE KEYS */;
INSERT INTO `service_item_images` VALUES ('c70c0c08-e26a-11f0-ba44-50ebf6d46ff9','c7017cf1-e26a-11f0-ba44-50ebf6d46ff9','c70c0c29-e26a-11f0-ba44-50ebf6d46ff9','/images/items/room1.jpg'),('c70c1126-e26a-11f0-ba44-50ebf6d46ff9','c7017cf1-e26a-11f0-ba44-50ebf6d46ff9','c70c1131-e26a-11f0-ba44-50ebf6d46ff9','/images/items/pool.jpg'),('c70c11ed-e26a-11f0-ba44-50ebf6d46ff9','c7017d04-e26a-11f0-ba44-50ebf6d46ff9','c70c11f7-e26a-11f0-ba44-50ebf6d46ff9','/images/items/cablecar.jpg'),('c70c1275-e26a-11f0-ba44-50ebf6d46ff9','c7017d05-e26a-11f0-ba44-50ebf6d46ff9','c70c127d-e26a-11f0-ba44-50ebf6d46ff9','/images/items/limo_interior.jpg'),('c70c12fa-e26a-11f0-ba44-50ebf6d46ff9','c7017cf1-e26a-11f0-ba44-50ebf6d46ff9','c70c1302-e26a-11f0-ba44-50ebf6d46ff9','/images/items/gym.jpg');
/*!40000 ALTER TABLE `service_item_images` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `service_transport`
--

DROP TABLE IF EXISTS `service_transport`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `service_transport` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `service_id` varchar(64) NOT NULL,
  `transport_type` varchar(100) NOT NULL,
  `supplier_id` varchar(64) NOT NULL,
  `departure_location` varchar(255) DEFAULT NULL,
  `arrival_location` varchar(255) DEFAULT NULL,
  `departure_time` datetime NOT NULL,
  `arrival_time` datetime NOT NULL,
  `total_seats` int NOT NULL,
  `available_seats` int NOT NULL,
  `seatType` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_service_transport_service_id` (`service_id`),
  KEY `IX_service_transport_supplier_id` (`supplier_id`),
  CONSTRAINT `service_transport_ibfk_3` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `service_transport_ibfk_4` FOREIGN KEY (`supplier_id`) REFERENCES `suppliers` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `service_transport`
--

LOCK TABLES `service_transport` WRITE;
/*!40000 ALTER TABLE `service_transport` DISABLE KEYS */;
INSERT INTO `service_transport` VALUES ('c70a5caa-e26a-11f0-ba44-50ebf6d46ff9','c7017d00-e26a-11f0-ba44-50ebf6d46ff9','Máy bay','c700606e-e26a-11f0-ba44-50ebf6d46ff9','Hà Nội','TP.HCM','2025-12-26 21:54:28','2025-12-26 23:54:28',200,100,'Economy'),('c70a6221-e26a-11f0-ba44-50ebf6d46ff9','c7017d05-e26a-11f0-ba44-50ebf6d46ff9','Ô tô','c700608e-e26a-11f0-ba44-50ebf6d46ff9','Nội Bài','Hà Nội','2025-12-26 21:54:28','2025-12-26 22:54:28',9,9,'VIP'),('c70a635a-e26a-11f0-ba44-50ebf6d46ff9','c7017cf1-e26a-11f0-ba44-50ebf6d46ff9','Khác','c7006086-e26a-11f0-ba44-50ebf6d46ff9','N/A','N/A','2025-12-26 21:54:28','2025-12-26 21:54:28',0,0,'N/A'),('c70a642b-e26a-11f0-ba44-50ebf6d46ff9','c7017d04-e26a-11f0-ba44-50ebf6d46ff9','Khác','c700608a-e26a-11f0-ba44-50ebf6d46ff9','N/A','N/A','2025-12-26 21:54:28','2025-12-26 21:54:28',0,0,'N/A'),('c70a64f9-e26a-11f0-ba44-50ebf6d46ff9','c7017d08-e26a-11f0-ba44-50ebf6d46ff9','Khác','c7006092-e26a-11f0-ba44-50ebf6d46ff9','N/A','N/A','2025-12-26 21:54:28','2025-12-26 21:54:28',0,0,'N/A');
/*!40000 ALTER TABLE `service_transport` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `service_type`
--

DROP TABLE IF EXISTS `service_type`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `service_type` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `name` varchar(255) NOT NULL,
  `description` varchar(512) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `IX_service_type_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `service_type`
--

LOCK TABLES `service_type` WRITE;
/*!40000 ALTER TABLE `service_type` DISABLE KEYS */;
INSERT INTO `service_type` VALUES ('c70148a5-e26a-11f0-ba44-50ebf6d46ff9','Khách sạn','Dịch vụ lưu trú'),('c70148b8-e26a-11f0-ba44-50ebf6d46ff9','Vé máy bay','Vận chuyển hàng không'),('c70148bb-e26a-11f0-ba44-50ebf6d46ff9','Vé tham quan','Vé vào cổng các khu vui chơi'),('c70148bd-e26a-11f0-ba44-50ebf6d46ff9','Thuê xe','Dịch vụ vận chuyển mặt đất'),('c70148c0-e26a-11f0-ba44-50ebf6d46ff9','Visa','Dịch vụ làm thị thực');
/*!40000 ALTER TABLE `service_type` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `services`
--

DROP TABLE IF EXISTS `services`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `services` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `service_type_id` varchar(64) NOT NULL,
  `supplier_id` varchar(64) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` varchar(512) NOT NULL,
  `price` decimal(18,2) NOT NULL,
  `unit` varchar(100) NOT NULL,
  `status` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_services_service_type_id` (`service_type_id`),
  KEY `IX_services_supplier_id` (`supplier_id`),
  CONSTRAINT `services_ibfk_3` FOREIGN KEY (`service_type_id`) REFERENCES `service_type` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `services_ibfk_4` FOREIGN KEY (`supplier_id`) REFERENCES `suppliers` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `services`
--

LOCK TABLES `services` WRITE;
/*!40000 ALTER TABLE `services` DISABLE KEYS */;
INSERT INTO `services` VALUES ('b645b359-e26e-11f0-ba44-50ebf6d46ff9','c70148a5-e26a-11f0-ba44-50ebf6d46ff9','b63eab85-e26e-11f0-ba44-50ebf6d46ff9','Vinpearl Resort Hạ Long','Đảo Rều, tầm nhìn 360 độ',3500000.00,'Đêm','Active'),('b645c179-e26e-11f0-ba44-50ebf6d46ff9','c70148bb-e26a-11f0-ba44-50ebf6d46ff9','b63eab87-e26e-11f0-ba44-50ebf6d46ff9','Vé Cáp treo Fansipan','Khứ hồi + Tàu hỏa leo núi',850000.00,'Vé','Active'),('b645c410-e26e-11f0-ba44-50ebf6d46ff9','c70148b8-e26a-11f0-ba44-50ebf6d46ff9','b63eab73-e26e-11f0-ba44-50ebf6d46ff9','Vé HN - Quy Nhơn','Bay Bamboo Airways',2100000.00,'Vé','Active'),('b645c595-e26e-11f0-ba44-50ebf6d46ff9','c70148bd-e26a-11f0-ba44-50ebf6d46ff9','b63eab8a-e26e-11f0-ba44-50ebf6d46ff9','Thuê xe máy Đà Lạt','Xe tay ga đời mới',150000.00,'Ngày','Active'),('b645c6ed-e26e-11f0-ba44-50ebf6d46ff9','c70148bb-e26a-11f0-ba44-50ebf6d46ff9','b63eab85-e26e-11f0-ba44-50ebf6d46ff9','Vé VinWonders Nam Hội An','Vui chơi không giới hạn',600000.00,'Vé','Active'),('c7017cf1-e26a-11f0-ba44-50ebf6d46ff9','c70148a5-e26a-11f0-ba44-50ebf6d46ff9','c7006086-e26a-11f0-ba44-50ebf6d46ff9','Khách sạn JW Marriott','Phòng Deluxe City View',5000000.00,'Đêm','Active'),('c7017d00-e26a-11f0-ba44-50ebf6d46ff9','c70148b8-e26a-11f0-ba44-50ebf6d46ff9','c700606e-e26a-11f0-ba44-50ebf6d46ff9','Vé máy bay HN-SG','Vé khứ hồi Vietnam Airlines',3000000.00,'Vé','Active'),('c7017d04-e26a-11f0-ba44-50ebf6d46ff9','c70148bb-e26a-11f0-ba44-50ebf6d46ff9','c700608a-e26a-11f0-ba44-50ebf6d46ff9','Vé Sun World Ba Na Hills','Vé cáp treo và buffet',900000.00,'Vé','Active'),('c7017d05-e26a-11f0-ba44-50ebf6d46ff9','c70148bd-e26a-11f0-ba44-50ebf6d46ff9','c700608e-e26a-11f0-ba44-50ebf6d46ff9','Xe Limousine 9 chỗ','Đưa đón sân bay',1500000.00,'Chuyến','Active'),('c7017d08-e26a-11f0-ba44-50ebf6d46ff9','c70148c0-e26a-11f0-ba44-50ebf6d46ff9','c7006092-e26a-11f0-ba44-50ebf6d46ff9','Visa Nhật Bản','Dịch vụ làm visa trọn gói',2500000.00,'Hồ sơ','Active');
/*!40000 ALTER TABLE `services` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `suppliers`
--

DROP TABLE IF EXISTS `suppliers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `suppliers` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `name` varchar(255) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `email` varchar(255) NOT NULL,
  `address` varchar(500) NOT NULL,
  `description` varchar(512) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `IX_suppliers_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `suppliers`
--

LOCK TABLES `suppliers` WRITE;
/*!40000 ALTER TABLE `suppliers` DISABLE KEYS */;
INSERT INTO `suppliers` VALUES ('b63eab73-e26e-11f0-ba44-50ebf6d46ff9','Bamboo Airways','19001166','sales@bamboo.vn','Hà Nội','Hãng hàng không Tre Việt.'),('b63eab85-e26e-11f0-ba44-50ebf6d46ff9','Vinpearl','1900232389','res@vinpearl.com','Nha Trang','Hệ thống nghỉ dưỡng 5 sao lớn nhất VN.'),('b63eab87-e26e-11f0-ba44-50ebf6d46ff9','Sun World','0989000000','contact@sunworld.vn','Đà Nẵng','Tổ hợp vui chơi giải trí đẳng cấp.'),('b63eab8a-e26e-11f0-ba44-50ebf6d46ff9','Xe Phương Trang','19006067','lienhe@futa.vn','TP.HCM','Vận chuyển hành khách liên tỉnh.'),('b63eab8f-e26e-11f0-ba44-50ebf6d46ff9','Vietjet Air','19001886','19001886@vietjetair.com','TP.HCM','Hãng hàng không thế hệ mới.'),('c700606e-e26a-11f0-ba44-50ebf6d46ff9','Vietnam Airlines','19001100','info@vietnamairlines.com','Hà Nội','Hãng hàng không quốc gia Việt Nam.'),('c7006086-e26a-11f0-ba44-50ebf6d46ff9','Marriott Hotels','02838222222','booking@marriott.com','Toàn cầu','Tập đoàn khách sạn quốc tế.'),('c700608a-e26a-11f0-ba44-50ebf6d46ff9','Sun Group','02433333333','contact@sungroup.com.vn','Đà Nẵng','Tập đoàn vui chơi giải trí hàng đầu.'),('c700608e-e26a-11f0-ba44-50ebf6d46ff9','Vietravel Transport','02838111111','transport@vietravel.com','TP.HCM','Đơn vị vận chuyển du lịch uy tín.'),('c7006092-e26a-11f0-ba44-50ebf6d46ff9','Klook','02877777777','support@klook.com','Online','Nền tảng đặt vé tham quan trực tuyến.');
/*!40000 ALTER TABLE `suppliers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tour`
--

DROP TABLE IF EXISTS `tour`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tour` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `name` varchar(255) NOT NULL,
  `type_id` varchar(64) NOT NULL,
  `destination_id_start` varchar(64) NOT NULL,
  `destination_id_end` varchar(64) NOT NULL,
  `description` varchar(512) NOT NULL,
  `duration_days` int NOT NULL,
  `duration_nights` int NOT NULL,
  `highlights` varchar(512) NOT NULL,
  `status` int NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `IX_tour_name` (`name`),
  KEY `IX_tour_destination_id_end` (`destination_id_end`),
  KEY `IX_tour_destination_id_start` (`destination_id_start`),
  KEY `IX_tour_type_id` (`type_id`),
  CONSTRAINT `tour_ibfk_7` FOREIGN KEY (`type_id`) REFERENCES `tour_type` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `tour_ibfk_8` FOREIGN KEY (`destination_id_start`) REFERENCES `destinations` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `tour_ibfk_9` FOREIGN KEY (`destination_id_end`) REFERENCES `destinations` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tour`
--

LOCK TABLES `tour` WRITE;
/*!40000 ALTER TABLE `tour` DISABLE KEYS */;
INSERT INTO `tour` VALUES ('b63f2690-e26e-11f0-ba44-50ebf6d46ff9','Du thuyền 5 sao Hạ Long: Ngủ đêm trên vịnh','c7001901-e26a-11f0-ba44-50ebf6d46ff9','b63e5a23-e26e-11f0-ba44-50ebf6d46ff9','b63e5a23-e26e-11f0-ba44-50ebf6d46ff9','Trải nghiệm đẳng cấp thượng lưu giữa kỳ quan.',2,1,'Chèo Kayak, Tiệc trà chiều',1),('b63f26a1-e26e-11f0-ba44-50ebf6d46ff9','Sapa - Fansipan: Chinh phục nóc nhà Đông Dương','c7001901-e26a-11f0-ba44-50ebf6d46ff9','b63e5a38-e26e-11f0-ba44-50ebf6d46ff9','b63e5a38-e26e-11f0-ba44-50ebf6d46ff9','Săn mây và khám phá văn hóa bản Cát Cát.',3,2,'Cáp treo Fansipan, Thác Bạc',1),('b63f26a3-e26e-11f0-ba44-50ebf6d46ff9','Đà Nẵng - Hội An - Bà Nà Hills','c7001901-e26a-11f0-ba44-50ebf6d46ff9','b63e5a3b-e26e-11f0-ba44-50ebf6d46ff9','b63e5a3b-e26e-11f0-ba44-50ebf6d46ff9','Hành trình di sản miền Trung.',4,3,'Cầu Vàng, Phố Cổ Hội An',1),('b63f26a5-e26e-11f0-ba44-50ebf6d46ff9','Đà Lạt: Thành phố mộng mơ','c7001901-e26a-11f0-ba44-50ebf6d46ff9','b63e5a3c-e26e-11f0-ba44-50ebf6d46ff9','b63e5a3c-e26e-11f0-ba44-50ebf6d46ff9','Check-in những địa điểm hot nhất xứ ngàn hoa.',3,2,'Quảng trường Lâm Viên, Langbiang',1),('b63f26a7-e26e-11f0-ba44-50ebf6d46ff9','Phú Quốc: Grand World - Địa Trung Hải','c7001901-e26a-11f0-ba44-50ebf6d46ff9','b63e5a40-e26e-11f0-ba44-50ebf6d46ff9','b63e5a40-e26e-11f0-ba44-50ebf6d46ff9','Khám phá thành phố không ngủ.',4,3,'VinWonders, Safari, Cáp treo Hòn Thơm',1),('c7009f80-e26a-11f0-ba44-50ebf6d46ff9','Khám phá Nhật Bản: Tokyo - Kyoto - Osaka','c70018fa-e26a-11f0-ba44-50ebf6d46ff9','c6ffd2a8-e26a-11f0-ba44-50ebf6d46ff9','c6ffd2a8-e26a-11f0-ba44-50ebf6d46ff9','Ngắm hoa anh đào và trải nghiệm tàu Shinkansen.',6,5,'Núi Phú Sĩ, Chùa Vàng',1),('c7009f92-e26a-11f0-ba44-50ebf6d46ff9','Thái Lan: Bangkok - Pattaya','c70018fd-e26a-11f0-ba44-50ebf6d46ff9','c6ffd2be-e26a-11f0-ba44-50ebf6d46ff9','c6ffd2be-e26a-11f0-ba44-50ebf6d46ff9','Thiên đường mua sắm và giải trí hàng đầu Đông Nam Á.',5,4,'Đảo San Hô, Show Alcazar',1),('c7009f97-e26a-11f0-ba44-50ebf6d46ff9','Châu Âu: Pháp - Thụy Sĩ - Ý','c70018fa-e26a-11f0-ba44-50ebf6d46ff9','c6ffd2c7-e26a-11f0-ba44-50ebf6d46ff9','c6ffd2c7-e26a-11f0-ba44-50ebf6d46ff9','Hành trình lãng mạn qua 3 quốc gia đẹp nhất lục địa già.',10,9,'Tháp Eiffel, Venice',1),('c7009f9a-e26a-11f0-ba44-50ebf6d46ff9','Bờ Đông Hoa Kỳ: New York - Washington DC','c70018fa-e26a-11f0-ba44-50ebf6d46ff9','c6ffd2c9-e26a-11f0-ba44-50ebf6d46ff9','c6ffd2c9-e26a-11f0-ba44-50ebf6d46ff9','Tham quan Tượng Nữ Thần Tự Do và Nhà Trắng.',7,6,'Times Square, Nhà Trắng',1),('c7009f9d-e26a-11f0-ba44-50ebf6d46ff9','Úc: Sydney - Melbourne','c70018e7-e26a-11f0-ba44-50ebf6d46ff9','c6ffd2cd-e26a-11f0-ba44-50ebf6d46ff9','c6ffd2cd-e26a-11f0-ba44-50ebf6d46ff9','Trải nghiệm mùa thu nước Úc và thăm Kangaroo.',6,5,'Nhà hát Opera, Blue Mountain',1);
/*!40000 ALTER TABLE `tour` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tour_booking_customers`
--

DROP TABLE IF EXISTS `tour_booking_customers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tour_booking_customers` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `booking_id` varchar(64) NOT NULL,
  `full_name` varchar(255) NOT NULL,
  `birthday` datetime NOT NULL,
  `age` int NOT NULL,
  `gender` varchar(10) NOT NULL,
  `price_applied` decimal(18,2) NOT NULL,
  `tour_price_id` varchar(64) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_tour_booking_customers_booking_id` (`booking_id`),
  KEY `IX_tour_booking_customers_tour_price_id` (`tour_price_id`),
  CONSTRAINT `tour_booking_customers_ibfk_3` FOREIGN KEY (`booking_id`) REFERENCES `booking_tour` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `tour_booking_customers_ibfk_4` FOREIGN KEY (`tour_price_id`) REFERENCES `tour_prices` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tour_booking_customers`
--

LOCK TABLES `tour_booking_customers` WRITE;
/*!40000 ALTER TABLE `tour_booking_customers` DISABLE KEYS */;
INSERT INTO `tour_booking_customers` VALUES ('3d98a106-c677-4df7-8643-541a3129cf26','6ff62df1-4f76-46bd-8bc5-aef160be3e34','huy','2004-08-23 07:00:00',21,'Nam',2500000.00,'b643c53d-e26e-11f0-ba44-50ebf6d46ff9'),('3f0e672f-8855-4055-b3a6-2bb86dfc840c','f4afa4fd-87a1-4e97-b73a-7ad56f4fbe2f','Doãn Huy','2004-08-23 07:00:00',21,'Nam',3500000.00,'b643b184-e26e-11f0-ba44-50ebf6d46ff9'),('868bf3f9-c961-4ed8-b6cc-ad49a990e103','3563f6f9-da24-4c3f-8a06-7328e7f8852c','doãn huy','2004-08-23 07:00:00',21,'Nam',3500000.00,'b643b184-e26e-11f0-ba44-50ebf6d46ff9'),('9a262ac5-6877-4204-8863-df7535a3ca77','f2fb658b-14bc-4f48-bbeb-b8c48496cb4a','Trần Quang Minh Đức','2004-01-01 07:00:00',21,'Nam',2800000.00,'b643c53d-e26e-11f0-ba44-50ebf6d46ff9'),('bebf29a2-5d1d-42b0-9a2e-34beff7b2651','99e7b28a-05a6-402d-9811-661eeeef7847','sdasdsad','2004-08-23 07:00:00',21,'Nam',3500000.00,'b643b184-e26e-11f0-ba44-50ebf6d46ff9');
/*!40000 ALTER TABLE `tour_booking_customers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tour_departures`
--

DROP TABLE IF EXISTS `tour_departures`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tour_departures` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `tour_id` varchar(64) NOT NULL,
  `departure_date` datetime NOT NULL,
  `total_seats` int NOT NULL,
  `available_seats` int NOT NULL,
  `adult_price` decimal(18,2) NOT NULL,
  `status` varchar(100) NOT NULL,
  `notes` varchar(512) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_tour_departures_tour_id` (`tour_id`),
  CONSTRAINT `tour_departures_ibfk_1` FOREIGN KEY (`tour_id`) REFERENCES `tour` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tour_departures`
--

LOCK TABLES `tour_departures` WRITE;
/*!40000 ALTER TABLE `tour_departures` DISABLE KEYS */;
INSERT INTO `tour_departures` VALUES ('6dbdc062-c239-4914-a94f-ee6f1aed6144','b63f2690-e26e-11f0-ba44-50ebf6d46ff9','2025-12-30 00:00:00',100,100,10000000.00,'Open',''),('b63f5275-e26e-11f0-ba44-50ebf6d46ff9','b63f2690-e26e-11f0-ba44-50ebf6d46ff9','2026-01-05 22:22:38',20,12,3500000.00,'Open','Du thuyền Ambassador'),('b63f5283-e26e-11f0-ba44-50ebf6d46ff9','b63f26a1-e26e-11f0-ba44-50ebf6d46ff9','2026-01-15 22:22:38',40,28,2800000.00,'Open','Xe giường nằm Cabin'),('b63f5285-e26e-11f0-ba44-50ebf6d46ff9','b63f26a3-e26e-11f0-ba44-50ebf6d46ff9','2026-01-25 22:22:38',30,25,5990000.00,'Open','Bay Vietnam Airlines'),('b63f5287-e26e-11f0-ba44-50ebf6d46ff9','b63f26a5-e26e-11f0-ba44-50ebf6d46ff9','2026-01-10 22:22:38',25,20,3200000.00,'Open','Khởi hành thứ 6 hàng tuần'),('b63f5289-e26e-11f0-ba44-50ebf6d46ff9','b63f26a7-e26e-11f0-ba44-50ebf6d46ff9','2026-02-09 22:22:38',30,28,7500000.00,'Open','Resort 5 sao'),('c700d89c-e26a-11f0-ba44-50ebf6d46ff9','c7009f80-e26a-11f0-ba44-50ebf6d46ff9','2026-01-25 21:54:28',20,20,35000000.00,'Open','Mùa hoa anh đào'),('c700d8ae-e26a-11f0-ba44-50ebf6d46ff9','c7009f92-e26a-11f0-ba44-50ebf6d46ff9','2026-01-10 21:54:28',30,25,7990000.00,'Open','Bay VNA'),('c700d8b2-e26a-11f0-ba44-50ebf6d46ff9','c7009f97-e26a-11f0-ba44-50ebf6d46ff9','2026-02-24 21:54:28',25,20,65000000.00,'Open','Visa Schengen'),('c700d8b4-e26a-11f0-ba44-50ebf6d46ff9','c7009f9a-e26a-11f0-ba44-50ebf6d46ff9','2026-02-09 21:54:28',20,15,89000000.00,'Open','Visa Mỹ'),('c700d8b7-e26a-11f0-ba44-50ebf6d46ff9','c7009f9d-e26a-11f0-ba44-50ebf6d46ff9','2026-03-26 21:54:28',25,25,45000000.00,'Open','Bay thẳng');
/*!40000 ALTER TABLE `tour_departures` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tour_guides`
--

DROP TABLE IF EXISTS `tour_guides`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tour_guides` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `tour_id` varchar(64) NOT NULL,
  `guide_id` varchar(64) NOT NULL,
  `notes` varchar(512) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_tour_guides_guide_id` (`guide_id`),
  KEY `IX_tour_guides_tour_id` (`tour_id`),
  CONSTRAINT `tour_guides_ibfk_3` FOREIGN KEY (`tour_id`) REFERENCES `tour` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `tour_guides_ibfk_4` FOREIGN KEY (`guide_id`) REFERENCES `guides` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tour_guides`
--

LOCK TABLES `tour_guides` WRITE;
/*!40000 ALTER TABLE `tour_guides` DISABLE KEYS */;
INSERT INTO `tour_guides` VALUES ('c7086832-e26a-11f0-ba44-50ebf6d46ff9','c7009f80-e26a-11f0-ba44-50ebf6d46ff9','c7010ef8-e26a-11f0-ba44-50ebf6d46ff9','Phụ trách đoàn Nhật tháng 4'),('c7086d69-e26a-11f0-ba44-50ebf6d46ff9','c7009f92-e26a-11f0-ba44-50ebf6d46ff9','c7010f13-e26a-11f0-ba44-50ebf6d46ff9','Phụ trách đoàn Thái hè'),('c7086e76-e26a-11f0-ba44-50ebf6d46ff9','c7009f97-e26a-11f0-ba44-50ebf6d46ff9','c7010f0b-e26a-11f0-ba44-50ebf6d46ff9','Phụ trách đoàn Châu Âu mùa thu'),('c7086f2f-e26a-11f0-ba44-50ebf6d46ff9','c7009f9a-e26a-11f0-ba44-50ebf6d46ff9','c7010f17-e26a-11f0-ba44-50ebf6d46ff9','Phụ trách đoàn VIP đi Mỹ'),('c7086feb-e26a-11f0-ba44-50ebf6d46ff9','c7009f9d-e26a-11f0-ba44-50ebf6d46ff9','c7010f17-e26a-11f0-ba44-50ebf6d46ff9','Phụ trách đoàn Úc cuối năm');
/*!40000 ALTER TABLE `tour_guides` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tour_images`
--

DROP TABLE IF EXISTS `tour_images`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tour_images` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `tour_id` varchar(64) NOT NULL,
  `image_url` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_tour_images_tour_id` (`tour_id`),
  CONSTRAINT `tour_images_ibfk_1` FOREIGN KEY (`tour_id`) REFERENCES `tour` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tour_images`
--

LOCK TABLES `tour_images` WRITE;
/*!40000 ALTER TABLE `tour_images` DISABLE KEYS */;
INSERT INTO `tour_images` VALUES ('03860982-e447-45a9-aee9-c3c172896100','c7009f97-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761917233-423315471.jpg'),('05f2a049-0d3f-423d-8de4-c6e722fb19be','b63f2690-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763076936-841612039.jpg'),('0f5fc453-4e7a-4297-a0ef-5129fe61c9db','b63f26a7-e26e-11f0-ba44-50ebf6d46ff9','/images/1766762978711-511821167.png'),('1467561b-0901-4ff7-b426-d1f2255479ad','b63f26a3-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763057286-573530325.jpg'),('1b04aba5-0566-4d5a-9158-c7d5dd0f9f3f','b63f26a1-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763066041-547643964.jpg'),('1c39383e-58a9-4f3b-b53c-246fe22131b3','c7009f9d-e26a-11f0-ba44-50ebf6d46ff9','/images/1766762455069-851566788.jpg'),('20b7e210-0ca6-4399-b4d8-f2fe7fe6bb05','c7009f97-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761917233-651420950.jpg'),('2c9f2902-e644-45bf-b85d-59a2808667f4','b63f26a5-e26e-11f0-ba44-50ebf6d46ff9','/images/1766762988530-818773530.jpg'),('2e61c6ba-c58a-47a6-a198-cb7f1c460601','b63f26a5-e26e-11f0-ba44-50ebf6d46ff9','/images/1766762988536-430526341.jpg'),('2ff9447f-eab4-4c6c-88cf-71819e760ebd','c7009f92-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761879925-26438564.jpg'),('30395410-5a09-4cdf-a9d7-6d3b1ea638ad','b63f26a5-e26e-11f0-ba44-50ebf6d46ff9','/images/1766762988535-965189442.jpg'),('30c61360-c5c0-4ca3-98e2-189dc85f9885','b63f26a1-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763066043-389656531.jpg'),('310b2e48-b381-46cc-a2a1-22501b9fb849','b63f26a3-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763057281-31988732.jpg'),('312e9be8-961e-4a3d-9ee4-34c42329a5b0','c7009f80-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761839579-633959405.jpg'),('36fa71e3-251e-4e3b-a0eb-424af09a3da2','c7009f9a-e26a-11f0-ba44-50ebf6d46ff9','/images/1766762445632-809557813.jpg'),('37460ac2-7a00-4bcc-bc41-77961bc9b8c7','c7009f9d-e26a-11f0-ba44-50ebf6d46ff9','/images/1766762455063-393504624.jpg'),('412a31f5-e250-4c44-a221-0c433cc65169','b63f26a5-e26e-11f0-ba44-50ebf6d46ff9','/images/1766762988536-184056472.jpg'),('42c3c265-c383-4aae-820a-5b91e07a8346','c7009f80-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761839554-529682185.jpg'),('4aa425c3-6eac-4ce6-b87c-7761a903df84','b63f26a5-e26e-11f0-ba44-50ebf6d46ff9','/images/1766762988537-538208221.jpg'),('5131d5fc-6aeb-4471-a1bf-0f5d129de8fd','b63f2690-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763076936-800901431.jpg'),('576a0069-ab2b-4dba-9d0d-8ab2ab7773cb','c7009f80-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761839584-90168672.jpg'),('5834288a-e5e7-40f1-9b31-11cb5f8365dd','b63f26a7-e26e-11f0-ba44-50ebf6d46ff9','/images/1766762978710-951268775.png'),('60281e8b-c4a9-48b5-a183-7fdb68a75d4a','c7009f97-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761917233-108694082.jpg'),('64b4bc5d-f498-4f9c-9d4e-5e88eeb9e015','c7009f97-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761917233-959376690.jpg'),('6c63d51a-05f2-4aaa-8b08-1986fc64bb2c','b63f26a1-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763066043-820712176.jpg'),('6dbfb6e1-4e5a-488a-8538-8b0acd209e01','b63f26a7-e26e-11f0-ba44-50ebf6d46ff9','/images/1766762978706-123057297.png'),('72904c68-6acf-4fbb-ae3a-e1e2029b9dd6','b63f26a5-e26e-11f0-ba44-50ebf6d46ff9','/images/1766762988534-253824968.jpg'),('766b52da-40ed-4b5d-9022-57c5102d62f5','c7009f80-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761839557-728222556.jpg'),('79e158fa-9787-49b9-9f8f-cba9377b7831','c7009f97-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761917233-113864774.jpg'),('7e42d90f-2642-4cb8-8ac2-fb6c1d22837a','c7009f92-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761879897-162380792.jpg'),('86e1b476-53c2-415d-b218-b420b6ee06b4','c7009f9a-e26a-11f0-ba44-50ebf6d46ff9','/images/1766762445627-670826125.jpg'),('8a84b74b-6ce1-4d6a-8745-f07d78103a74','c7009f9d-e26a-11f0-ba44-50ebf6d46ff9','/images/1766762455031-282416410.jpg'),('9b025921-c8c9-4993-93da-ff833b7bdbf4','c7009f92-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761879893-224454249.jpg'),('9b5e6f0c-85f1-4623-bbc3-ce68413d9217','b63f26a1-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763066041-46654750.jpg'),('9c6735b4-57ca-4246-9b1b-c36938c3c17d','b63f26a5-e26e-11f0-ba44-50ebf6d46ff9','/images/1766762988530-487793332.jpg'),('9fd64503-708a-4811-a243-303f9ecb0218','c7009f9d-e26a-11f0-ba44-50ebf6d46ff9','/images/1766762455029-1971399.jpg'),('a108d21f-0f09-4f8d-96fb-bcb554205b95','b63f2690-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763076936-328020786.jpg'),('a14d8901-2f75-4659-9b6f-e643a5fb8289','c7009f80-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761839583-889659773.jpg'),('a37fd6d0-f8cf-43bc-8397-420441c50627','b63f26a3-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763057299-918608192.jpg'),('a4cecf26-1255-427f-b079-aaa2b419cace','c7009f80-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761839555-697808154.jpg'),('a53b8b87-4145-4895-98dc-6d2b4ef2dcac','c7009f97-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761917233-93277514.jpg'),('aadc64fe-52b2-46c3-91b3-2ff239504d6d','c7009f92-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761879889-752739144.jpg'),('ac0ce4a9-4401-4585-9f1a-888f5d4f902a','b63f26a3-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763057293-730371171.jpg'),('ac857762-fd5a-4a2f-a698-e8e082133f77','b63f26a1-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763066043-882522323.jpg'),('c1a9cfea-bfef-450c-b465-0ad45bb7dd93','c7009f9a-e26a-11f0-ba44-50ebf6d46ff9','/images/1766762445648-555072906.jpg'),('c310258f-8309-4d3d-a8a4-526d0f1d31ff','c7009f80-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761839574-985568637.jpg'),('c9d4e04d-82d5-4fea-a884-d31cbda0975c','b63f2690-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763076936-304067410.jpg'),('ca8b8b17-abf0-437e-a233-bdb327dd907e','c7009f80-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761839581-340302380.jpg'),('cccf16e3-cc94-44ec-9293-152ebfb96aab','b63f26a7-e26e-11f0-ba44-50ebf6d46ff9','/images/1766762978709-322630513.png'),('cceed53d-7ba2-4adc-979a-5ec4de4c3c5e','c7009f97-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761917233-276995502.jpg'),('d1ef033f-14b1-4e7c-9d3a-bcb7ea91fba6','b63f26a3-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763057290-351514430.jpg'),('d2ab904a-c91b-4af3-b8b5-c29e8dd6da55','b63f26a7-e26e-11f0-ba44-50ebf6d46ff9','/images/1766762978707-811450574.png'),('d4b1a625-c884-43a9-bd25-1b12521ab9be','c7009f80-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761839587-301271764.jpg'),('d709c70a-5804-4585-b2c8-117299e3c986','c7009f9a-e26a-11f0-ba44-50ebf6d46ff9','/images/1766762445645-267708078.jpg'),('dbd22fcf-5f78-41a5-8d6f-58126c594e69','c7009f80-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761839576-691921707.jpg'),('dc1382a6-6a4a-4322-8fe9-69aee57025e6','b63f2690-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763076936-720572023.jpg'),('ddcde059-9885-4687-bedb-e5e4384a3c05','b63f26a1-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763066043-887353101.jpg'),('e3dfee1c-4786-4c40-9173-a9f45d70090d','b63f26a3-e26e-11f0-ba44-50ebf6d46ff9','/images/1766763057306-936678975.jpg'),('e40ead6e-7872-4c6e-b95f-fc0c43e5495d','b63f26a5-e26e-11f0-ba44-50ebf6d46ff9','/images/1766762988533-409459558.jpg'),('e4ea01ac-7630-4c96-a99e-2d276c1facc4','b63f26a7-e26e-11f0-ba44-50ebf6d46ff9','/images/1766762978707-479046897.png'),('e63d3568-d798-49b5-9669-59760ab0bd3e','c7009f9d-e26a-11f0-ba44-50ebf6d46ff9','/images/1766762455024-772357232.jpg'),('ec4d0183-f73c-45d9-ad49-a89f6f58ae22','b63f26a5-e26e-11f0-ba44-50ebf6d46ff9','/images/1766762988532-4525742.jpg'),('fbc7df03-2142-4e61-aef7-3b36030fdd6c','b63f26a7-e26e-11f0-ba44-50ebf6d46ff9','/images/1766762978707-91929823.png'),('fd1087d8-b685-493f-9f7a-78215a15322b','c7009f9a-e26a-11f0-ba44-50ebf6d46ff9','/images/1766762445624-261540320.jpg'),('fda3768f-595f-404f-af09-453301f592c0','c7009f92-e26a-11f0-ba44-50ebf6d46ff9','/images/1766761879900-563245237.jpg');
/*!40000 ALTER TABLE `tour_images` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tour_notes`
--

DROP TABLE IF EXISTS `tour_notes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tour_notes` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `tour_id` varchar(64) NOT NULL,
  `note` varchar(512) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_tour_notes_tour_id` (`tour_id`),
  CONSTRAINT `tour_notes_ibfk_1` FOREIGN KEY (`tour_id`) REFERENCES `tour` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tour_notes`
--

LOCK TABLES `tour_notes` WRITE;
/*!40000 ALTER TABLE `tour_notes` DISABLE KEYS */;
INSERT INTO `tour_notes` VALUES ('c707663e-e26a-11f0-ba44-50ebf6d46ff9','c7009f80-e26a-11f0-ba44-50ebf6d46ff9','Mang theo quần áo ấm và ổ cắm chuyển đổi.'),('c7077d9b-e26a-11f0-ba44-50ebf6d46ff9','c7009f92-e26a-11f0-ba44-50ebf6d46ff9','Không mang quá 5000 USD tiền mặt.'),('c7077ef5-e26a-11f0-ba44-50ebf6d46ff9','c7009f97-e26a-11f0-ba44-50ebf6d46ff9','Cẩn thận tư trang tại các điểm tham quan đông người.'),('c7077fc8-e26a-11f0-ba44-50ebf6d46ff9','c7009f9a-e26a-11f0-ba44-50ebf6d46ff9','Chuẩn bị hồ sơ phỏng vấn Visa kỹ lưỡng.'),('c7078054-e26a-11f0-ba44-50ebf6d46ff9','c7009f9d-e26a-11f0-ba44-50ebf6d46ff9','Không mang thực phẩm tươi sống vào Úc.');
/*!40000 ALTER TABLE `tour_notes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tour_prices`
--

DROP TABLE IF EXISTS `tour_prices`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tour_prices` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `departure_id` varchar(64) NOT NULL,
  `customer_type` varchar(100) NOT NULL,
  `age_from` int NOT NULL,
  `age_to` int NOT NULL,
  `price_type` varchar(100) NOT NULL,
  `value` decimal(18,2) NOT NULL,
  `description` varchar(512) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_tour_prices_departure_id` (`departure_id`),
  CONSTRAINT `tour_prices_ibfk_1` FOREIGN KEY (`departure_id`) REFERENCES `tour_departures` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tour_prices`
--

LOCK TABLES `tour_prices` WRITE;
/*!40000 ALTER TABLE `tour_prices` DISABLE KEYS */;
INSERT INTO `tour_prices` VALUES ('1fd31acc-d484-4a47-9705-f9ddd5618c88','b63f5283-e26e-11f0-ba44-50ebf6d46ff9','Trẻ nhỏ',3,5,'Percent',50.00,''),('2e258783-347f-4067-a92e-4f7446730b30','b63f5283-e26e-11f0-ba44-50ebf6d46ff9','Em bé',0,2,'Percent',0.00,''),('32cc5b81-fc7a-4969-a939-7c2690874822','6dbdc062-c239-4914-a94f-ee6f1aed6144','Em bé',0,2,'Percent',0.00,''),('41f17ba2-67df-4531-a226-8cef561f0f16','b63f5275-e26e-11f0-ba44-50ebf6d46ff9','Em bé',0,2,'Percent',0.00,''),('7610f673-6a70-4918-aae2-cd4623e8b539','6dbdc062-c239-4914-a94f-ee6f1aed6144','Người lớn',11,99,'Percent',100.00,''),('7e95e3a0-b473-4c60-9165-12802be093d7','6dbdc062-c239-4914-a94f-ee6f1aed6144','Thiếu Nhi',6,11,'Percent',75.00,''),('b643b184-e26e-11f0-ba44-50ebf6d46ff9','b63f5275-e26e-11f0-ba44-50ebf6d46ff9','Người lớn',12,99,'Percent',100.00,'Phòng Deluxe'),('b643c53d-e26e-11f0-ba44-50ebf6d46ff9','b63f5283-e26e-11f0-ba44-50ebf6d46ff9','Người lớn',11,99,'Percent',100.00,''),('b643c659-e26e-11f0-ba44-50ebf6d46ff9','b63f5285-e26e-11f0-ba44-50ebf6d46ff9','Trẻ em',5,11,'Percent',75.00,'Ngủ chung giường'),('b643c6f9-e26e-11f0-ba44-50ebf6d46ff9','b63f5287-e26e-11f0-ba44-50ebf6d46ff9','Người lớn',12,99,'Fixed',3200000.00,'Khách sạn 4 sao'),('b643c7a5-e26e-11f0-ba44-50ebf6d46ff9','b63f5289-e26e-11f0-ba44-50ebf6d46ff9','Combo',12,99,'Fixed',7500000.00,'Vé máy bay + Khách sạn'),('c1314616-ed65-485f-80c2-7781859f2d22','6dbdc062-c239-4914-a94f-ee6f1aed6144','Trẻ nhỏ',3,5,'Percent',50.00,''),('c37611a2-47ca-4122-b434-43e4229a46f9','b63f5283-e26e-11f0-ba44-50ebf6d46ff9','Trẻ nhỏ',6,10,'Percent',75.00,''),('c705ecb2-e26a-11f0-ba44-50ebf6d46ff9','c700d89c-e26a-11f0-ba44-50ebf6d46ff9','Người lớn',12,99,'Fixed',35000000.00,'Giá trọn gói'),('c705f200-e26a-11f0-ba44-50ebf6d46ff9','c700d8ae-e26a-11f0-ba44-50ebf6d46ff9','Trẻ em',5,11,'Percent',75.00,'Ngủ chung giường'),('c705f2e4-e26a-11f0-ba44-50ebf6d46ff9','c700d8b2-e26a-11f0-ba44-50ebf6d46ff9','Em bé',0,2,'Percent',30.00,'Phí sân bay'),('c705f374-e26a-11f0-ba44-50ebf6d46ff9','c700d8b4-e26a-11f0-ba44-50ebf6d46ff9','Người lớn',12,99,'Fixed',89000000.00,'Bao gồm lệ phí visa'),('c705f406-e26a-11f0-ba44-50ebf6d46ff9','c700d8b7-e26a-11f0-ba44-50ebf6d46ff9','Phòng đơn',18,99,'Fixed',15000000.00,'Phụ thu'),('c9d005a8-f511-41d6-ac15-6c5387896427','b63f5275-e26e-11f0-ba44-50ebf6d46ff9','Thiếu Nhi',6,11,'Percent',75.00,''),('e06a9930-3871-428a-9336-a41d4d6367f7','b63f5275-e26e-11f0-ba44-50ebf6d46ff9','Trẻ nhỏ',3,5,'Percent',50.00,'');
/*!40000 ALTER TABLE `tour_prices` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tour_reviews`
--

DROP TABLE IF EXISTS `tour_reviews`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tour_reviews` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `tour_id` varchar(64) NOT NULL,
  `user_id` varchar(64) NOT NULL,
  `rating` int NOT NULL,
  `comment` varchar(512) NOT NULL,
  `images` varchar(512) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_tour_reviews_tour_id` (`tour_id`),
  KEY `IX_tour_reviews_user_id` (`user_id`),
  CONSTRAINT `tour_reviews_ibfk_3` FOREIGN KEY (`tour_id`) REFERENCES `tour` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `tour_reviews_ibfk_4` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tour_reviews`
--

LOCK TABLES `tour_reviews` WRITE;
/*!40000 ALTER TABLE `tour_reviews` DISABLE KEYS */;
INSERT INTO `tour_reviews` VALUES ('b6490b7b-e26e-11f0-ba44-50ebf6d46ff9','b63f2690-e26e-11f0-ba44-50ebf6d46ff9','b63eef1a-e26e-11f0-ba44-50ebf6d46ff9',5,'Du thuyền đẹp, đồ ăn ngon.','/reviews/hl1.jpg'),('b6491300-e26e-11f0-ba44-50ebf6d46ff9','b63f26a1-e26e-11f0-ba44-50ebf6d46ff9','b63eef35-e26e-11f0-ba44-50ebf6d46ff9',4,'Cảnh đẹp nhưng leo núi hơi mệt.','/reviews/sp1.jpg'),('b6491422-e26e-11f0-ba44-50ebf6d46ff9','b63f26a3-e26e-11f0-ba44-50ebf6d46ff9','b63eef1a-e26e-11f0-ba44-50ebf6d46ff9',5,'Đà Nẵng tuyệt vời, cầu Vàng rất đẹp.',NULL),('b6491507-e26e-11f0-ba44-50ebf6d46ff9','b63f26a7-e26e-11f0-ba44-50ebf6d46ff9','b63eef35-e26e-11f0-ba44-50ebf6d46ff9',5,'VinWonders chơi cả ngày không chán.','/reviews/pq1.jpg'),('b64915d0-e26e-11f0-ba44-50ebf6d46ff9','b63f26a5-e26e-11f0-ba44-50ebf6d46ff9','b63eef1a-e26e-11f0-ba44-50ebf6d46ff9',4,'Đà Lạt se lạnh, rất thích.',NULL),('c70e086d-e26a-11f0-ba44-50ebf6d46ff9','c7009f80-e26a-11f0-ba44-50ebf6d46ff9','c6ff263a-e26a-11f0-ba44-50ebf6d46ff9',5,'Chuyến đi tuyệt vời, hoa anh đào rất đẹp.','/reviews/img1.jpg'),('c70e0dc1-e26a-11f0-ba44-50ebf6d46ff9','c7009f92-e26a-11f0-ba44-50ebf6d46ff9','c6ff3b7e-e26a-11f0-ba44-50ebf6d46ff9',4,'Tour vui, đồ ăn ngon nhưng hơi cay.',NULL),('c70e0ec5-e26a-11f0-ba44-50ebf6d46ff9','c7009f97-e26a-11f0-ba44-50ebf6d46ff9','c6ff263a-e26a-11f0-ba44-50ebf6d46ff9',5,'Châu Âu lãng mạn, khách sạn tốt.','/reviews/img2.jpg'),('c70e0f7e-e26a-11f0-ba44-50ebf6d46ff9','c7009f80-e26a-11f0-ba44-50ebf6d46ff9','c6ff3b7e-e26a-11f0-ba44-50ebf6d46ff9',5,'Hướng dẫn viên nhiệt tình, chu đáo.',NULL),('c70e103c-e26a-11f0-ba44-50ebf6d46ff9','c7009f9d-e26a-11f0-ba44-50ebf6d46ff9','c6ff263a-e26a-11f0-ba44-50ebf6d46ff9',4,'Cảnh đẹp, di chuyển hơi nhiều.',NULL);
/*!40000 ALTER TABLE `tour_reviews` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tour_schedules`
--

DROP TABLE IF EXISTS `tour_schedules`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tour_schedules` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `tour_id` varchar(64) NOT NULL,
  `day_number` int NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` varchar(512) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_tour_schedules_tour_id` (`tour_id`),
  CONSTRAINT `tour_schedules_ibfk_1` FOREIGN KEY (`tour_id`) REFERENCES `tour` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tour_schedules`
--

LOCK TABLES `tour_schedules` WRITE;
/*!40000 ALTER TABLE `tour_schedules` DISABLE KEYS */;
INSERT INTO `tour_schedules` VALUES ('b6444aaa-e26e-11f0-ba44-50ebf6d46ff9','b63f2690-e26e-11f0-ba44-50ebf6d46ff9',1,'Hà Nội - Hạ Long','Xe đón tại phố cổ, di chuyển xuống cảng Tuần Châu.'),('b64450eb-e26e-11f0-ba44-50ebf6d46ff9','b63f26a1-e26e-11f0-ba44-50ebf6d46ff9',1,'Hà Nội - Sapa','Đi cao tốc Nội Bài - Lào Cai, chiều thăm núi Hàm Rồng.'),('b64451d0-e26e-11f0-ba44-50ebf6d46ff9','b63f26a3-e26e-11f0-ba44-50ebf6d46ff9',1,'Đón sân bay - Bán đảo Sơn Trà','Tham quan chùa Linh Ứng, tắm biển Mỹ Khê.'),('b6445265-e26e-11f0-ba44-50ebf6d46ff9','b63f26a5-e26e-11f0-ba44-50ebf6d46ff9',1,'TP.HCM - Đà Lạt','Di chuyển xe Limousine, tối dạo chợ đêm Đà Lạt.'),('b6445325-e26e-11f0-ba44-50ebf6d46ff9','b63f26a7-e26e-11f0-ba44-50ebf6d46ff9',1,'Đón sân bay - Sunset Sanato','Check-in ngắm hoàng hôn đẹp nhất đảo ngọc.'),('c70675cd-e26a-11f0-ba44-50ebf6d46ff9','c7009f80-e26a-11f0-ba44-50ebf6d46ff9',1,'Hà Nội - Tokyo','Bay đến sân bay Narita, nhận phòng khách sạn.'),('c7067ab9-e26a-11f0-ba44-50ebf6d46ff9','c7009f80-e26a-11f0-ba44-50ebf6d46ff9',2,'Tokyo City Tour','Tham quan đền Asakusa, tháp Tokyo Skytree.'),('c7067b90-e26a-11f0-ba44-50ebf6d46ff9','c7009f92-e26a-11f0-ba44-50ebf6d46ff9',1,'TP.HCM - Bangkok','Đáp chuyến bay đến Bangkok, xe đưa về Pattaya.'),('c7067c1a-e26a-11f0-ba44-50ebf6d46ff9','c7009f97-e26a-11f0-ba44-50ebf6d46ff9',1,'Hà Nội - Paris','Chuyến bay dài đến kinh đô ánh sáng.'),('c7067cbc-e26a-11f0-ba44-50ebf6d46ff9','c7009f9d-e26a-11f0-ba44-50ebf6d46ff9',1,'TP.HCM - Sydney','Bay qua đêm đến Úc.'),('ef19c03f-e2c4-11f0-ba44-50ebf6d46ff9','b63f2690-e26e-11f0-ba44-50ebf6d46ff9',2,'Bà Nà Hills - Đường lên tiên cảnh - Cầu Vàng','Khởi hành đi khu du lịch Bà Nà Hills. Trải nghiệm cáp treo đạt 4 kỷ lục thế giới. Tham quan Cầu Vàng (Golden Bridge), Vườn hoa Le Jardin D’Amour, Hầm rượu Debay. Vui chơi tại Fantasy Park.'),('ef1a0b79-e2c4-11f0-ba44-50ebf6d46ff9','b63f2690-e26e-11f0-ba44-50ebf6d46ff9',3,'Ngũ Hành Sơn - Phố cổ Hội An','Tham quan danh thắng Ngũ Hành Sơn và Làng đá mỹ nghệ Non Nước. Di chuyển vào Hội An, bách bộ tham quan Chùa Cầu, Nhà Cổ Tấn Ký, Hội Quán Phước Kiến. Thưởng thức đặc sản Cao Lầu, Mì Quảng.'),('ef1a136f-e2c4-11f0-ba44-50ebf6d46ff9','b63f2690-e26e-11f0-ba44-50ebf6d46ff9',4,'Mua sắm đặc sản - Tiễn sân bay','Quý khách tự do tham quan Chợ Hàn mua sắm đặc sản Miền Trung làm quà (Mắm nêm, Chả bò...). Xe đưa quý khách ra sân bay Đà Nẵng. Kết thúc chương trình tour.');
/*!40000 ALTER TABLE `tour_schedules` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tour_type`
--

DROP TABLE IF EXISTS `tour_type`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tour_type` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `name` varchar(255) NOT NULL,
  `description` varchar(512) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `IX_tour_type_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tour_type`
--

LOCK TABLES `tour_type` WRITE;
/*!40000 ALTER TABLE `tour_type` DISABLE KEYS */;
INSERT INTO `tour_type` VALUES ('c70018e7-e26a-11f0-ba44-50ebf6d46ff9','Du lịch Nghỉ dưỡng','Tận hưởng dịch vụ cao cấp tại các resort 5 sao.'),('c70018fa-e26a-11f0-ba44-50ebf6d46ff9','Du lịch Khám phá','Trải nghiệm văn hóa và thiên nhiên hoang dã.'),('c70018fd-e26a-11f0-ba44-50ebf6d46ff9','Du lịch Mua sắm','Kết hợp tham quan và shopping tại các trung tâm lớn.'),('c7001901-e26a-11f0-ba44-50ebf6d46ff9','Du lịch Ẩm thực','Khám phá nền ẩm thực đặc sắc của địa phương.'),('c7001906-e26a-11f0-ba44-50ebf6d46ff9','Tour Trăng mật','Gói tour lãng mạn thiết kế riêng cho các cặp đôi.');
/*!40000 ALTER TABLE `tour_type` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_points`
--

DROP TABLE IF EXISTS `user_points`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_points` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `user_id` varchar(64) NOT NULL,
  `points` int NOT NULL,
  `reason` varchar(512) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_user_points_user_id` (`user_id`),
  CONSTRAINT `user_points_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_points`
--

LOCK TABLES `user_points` WRITE;
/*!40000 ALTER TABLE `user_points` DISABLE KEYS */;
INSERT INTO `user_points` VALUES ('c70f053b-e26a-11f0-ba44-50ebf6d46ff9','c6ff263a-e26a-11f0-ba44-50ebf6d46ff9',100,'Đăng ký tài khoản'),('c70f0aa4-e26a-11f0-ba44-50ebf6d46ff9','c6ff263a-e26a-11f0-ba44-50ebf6d46ff9',50,'Đánh giá tour'),('c70f0b8c-e26a-11f0-ba44-50ebf6d46ff9','c6ff3b7e-e26a-11f0-ba44-50ebf6d46ff9',200,'Đặt tour thành công'),('c70f0c13-e26a-11f0-ba44-50ebf6d46ff9','c6ff3b7e-e26a-11f0-ba44-50ebf6d46ff9',10,'Đăng nhập hàng ngày'),('c70f0c95-e26a-11f0-ba44-50ebf6d46ff9','c6ff3ba7-e26a-11f0-ba44-50ebf6d46ff9',500,'Giới thiệu bạn bè');
/*!40000 ALTER TABLE `user_points` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_vouchers`
--

DROP TABLE IF EXISTS `user_vouchers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_vouchers` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `user_id` varchar(64) NOT NULL,
  `voucher_id` varchar(64) NOT NULL,
  `status` varchar(50) NOT NULL,
  `used_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `IX_user_vouchers_user_id` (`user_id`),
  KEY `IX_user_vouchers_voucher_id` (`voucher_id`),
  CONSTRAINT `user_vouchers_ibfk_3` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `user_vouchers_ibfk_4` FOREIGN KEY (`voucher_id`) REFERENCES `vouchers` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_vouchers`
--

LOCK TABLES `user_vouchers` WRITE;
/*!40000 ALTER TABLE `user_vouchers` DISABLE KEYS */;
INSERT INTO `user_vouchers` VALUES ('1034bfaa-b4c0-4ea9-8bc2-4999d317f9db','26f757e4-64df-4d5a-9917-3567a563bb6c','b6481109-e26e-11f0-ba44-50ebf6d46ff9','Active',NULL),('212890d9-ce30-44e0-aed5-8c9f91761828','26f757e4-64df-4d5a-9917-3567a563bb6c','b6480fd8-e26e-11f0-ba44-50ebf6d46ff9','Active',NULL),('258a54f9-78b4-4ed1-aba8-8a596cdd0780','26f757e4-64df-4d5a-9917-3567a563bb6c','b6481080-e26e-11f0-ba44-50ebf6d46ff9','Active',NULL),('4283f9d5-7eda-4a6f-808a-46c0ecb07e45','26f757e4-64df-4d5a-9917-3567a563bb6c','b6480ed7-e26e-11f0-ba44-50ebf6d46ff9','Active',NULL),('71511f01-533a-4421-8774-305c8ef435a7','26f757e4-64df-4d5a-9917-3567a563bb6c','f3220e33-2c1f-4238-9b18-ec4ec59b8836','Active',NULL),('9b4394ec-4205-4106-b5a6-1ac6420245fb','26f757e4-64df-4d5a-9917-3567a563bb6c','b64806ef-e26e-11f0-ba44-50ebf6d46ff9','Active',NULL),('c70f7ac2-e26a-11f0-ba44-50ebf6d46ff9','c6ff263a-e26a-11f0-ba44-50ebf6d46ff9','c701ac41-e26a-11f0-ba44-50ebf6d46ff9','Available',NULL),('c70f80ee-e26a-11f0-ba44-50ebf6d46ff9','c6ff263a-e26a-11f0-ba44-50ebf6d46ff9','c701ac51-e26a-11f0-ba44-50ebf6d46ff9','Used','2025-12-26 21:54:28'),('c70f823b-e26a-11f0-ba44-50ebf6d46ff9','c6ff3b7e-e26a-11f0-ba44-50ebf6d46ff9','c701ac41-e26a-11f0-ba44-50ebf6d46ff9','Available',NULL),('c70f82f7-e26a-11f0-ba44-50ebf6d46ff9','c6ff3ba7-e26a-11f0-ba44-50ebf6d46ff9','c701ac55-e26a-11f0-ba44-50ebf6d46ff9','Available',NULL),('c70f83b1-e26a-11f0-ba44-50ebf6d46ff9','c6ff3bac-e26a-11f0-ba44-50ebf6d46ff9','c701ac5a-e26a-11f0-ba44-50ebf6d46ff9','Expired',NULL),('f860b3e0-c619-4a09-a1a8-9ad01cbb5ba7','26f757e4-64df-4d5a-9917-3567a563bb6c','c701ac41-e26a-11f0-ba44-50ebf6d46ff9','Active',NULL);
/*!40000 ALTER TABLE `user_vouchers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) DEFAULT NULL,
  `phone` varchar(20) NOT NULL,
  `sex` varchar(10) DEFAULT NULL,
  `address` varchar(255) NOT NULL,
  `country` varchar(100) NOT NULL,
  `avatar` varchar(255) DEFAULT NULL,
  `role` varchar(100) NOT NULL,
  `status` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `IX_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES ('26f757e4-64df-4d5a-9917-3567a563bb6c','Doãn Quốc huy','doanquochuy23082004@gmail.com','$2b$10$oU4dxk8.Uo//fPfjlmvTa.1Ej60Sov4jow4DtNjwZ//gNw85kKYPm','0978320099','Male','Hà Nội','Việt Nam','/images/1766761962043-118845085.jpeg','Customer','Active'),('b63eef1a-e26e-11f0-ba44-50ebf6d46ff9','Phạm Minh Tuấn','tuan.pham@vn.test','$2b$10$hashvn1','0988111222','Nam','Thanh Xuân, Hà Nội','Việt Nam',NULL,'Customer','Active'),('b63eef35-e26e-11f0-ba44-50ebf6d46ff9','Nguyễn Thu Hà','ha.nguyen@vn.test','$2b$10$hashvn2','0988333444','Nữ','Quận 3, TP.HCM','Việt Nam',NULL,'Customer','Active'),('b63eef39-e26e-11f0-ba44-50ebf6d46ff9','Trần Văn Hùng','hung.guide@vn.test','$2b$10$hashvn3','0988555666','Nam','Sapa, Lào Cai','Việt Nam','/images/1766797666170-714763000.png','Guide','Active'),('b63eef3a-e26e-11f0-ba44-50ebf6d46ff9','Lê Thị Mai','mai.guide@vn.test','$2b$10$hashvn4','0988777888','Nữ','Phú Quốc, Kiên Giang','Việt Nam','/images/1766797676830-565210114.jpg','Guide','Active'),('b63eef3d-e26e-11f0-ba44-50ebf6d46ff9','Admin Việt Nam','admin.vn@huyvivu.com','$2b$10$hashvn5','0988999000','Nam','Đà Nẵng','Việt Nam',NULL,'Admin','Active'),('c6ff263a-e26a-11f0-ba44-50ebf6d46ff9','Nguyễn Văn An','an.nguyen@test.com','$2b$10$hash1','0901111111','Nam','Hà Nội','Việt Nam',NULL,'Customer','Active'),('c6ff3b7e-e26a-11f0-ba44-50ebf6d46ff9','Trần Thị Bình','binh.tran@test.com','$2b$10$hash2','0902222222','Nữ','Đà Nẵng','Việt Nam',NULL,'Customer','Active'),('c6ff3ba7-e26a-11f0-ba44-50ebf6d46ff9','Lê Hoàng Cường','cuong.le@test.com','$2b$10$hash3','0903333333','Nam','TP.HCM','Việt Nam','/images/1766761382984-577188929.JPG','Guide','Active'),('c6ff3bac-e26a-11f0-ba44-50ebf6d46ff9','Phạm Thu Dung','dung.pham@test.com','$2b$10$hash4','0904444444','Nữ','Cần Thơ','Việt Nam','/images/1766761377553-848786287.jpg','Guide','Active'),('c6ff3bb0-e26a-11f0-ba44-50ebf6d46ff9','Hoàng Văn Em','em.hoang@test.com','$2b$10$hash5','0905555555','Nam','Hải Phòng','Việt Nam','/images/1766761372090-877770268.jpg','Admin','Active'),('fedb2154-3581-43ef-b73d-9095e120031b','Doãn Quốc huy','doanhuypc2308@gmail.com','$2b$10$1QQvxs5tqzcEOl0z2YUqB.yTznzbQ.oPB.txAfmZpnU6ewIwrJN3S','0978320093','Nam','Hà Nội','Việt Nam','/images/1766761490821-803750560.jpg','Admin','Active');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `vouchers`
--

DROP TABLE IF EXISTS `vouchers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `vouchers` (
  `id` varchar(64) NOT NULL DEFAULT (uuid()),
  `code` varchar(450) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` varchar(512) NOT NULL,
  `discount_type` varchar(100) NOT NULL,
  `discount_value` decimal(18,2) NOT NULL,
  `start_date` datetime NOT NULL,
  `end_date` datetime NOT NULL,
  `total_count` int NOT NULL,
  `used_count` int NOT NULL,
  `status` varchar(50) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `IX_vouchers_code` (`code`(255))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vouchers`
--

LOCK TABLES `vouchers` WRITE;
/*!40000 ALTER TABLE `vouchers` DISABLE KEYS */;
INSERT INTO `vouchers` VALUES ('b64806ef-e26e-11f0-ba44-50ebf6d46ff9','VIETNAM2025','Yêu Việt Nam','Giảm 50k cho tour nội địa','Fixed',50000.00,'2025-12-26 22:22:38','2026-12-26 22:22:38',2000,1,'Active'),('b6480ed7-e26e-11f0-ba44-50ebf6d46ff9','HALONG100','Chào Hạ Long','Giảm 100k vé du thuyền','Fixed',100000.00,'2025-12-26 22:22:38','2026-03-26 22:22:38',500,1,'Active'),('b6480fd8-e26e-11f0-ba44-50ebf6d46ff9','SUNWORLD','Vui chơi thả ga','Giảm 5% vé Sun World','Percentage',5.00,'2025-12-26 22:22:38','2026-06-26 22:22:38',1000,1,'Active'),('b6481080-e26e-11f0-ba44-50ebf6d46ff9','BAMBOO','Bay cùng Bamboo','Giảm 200k vé máy bay','Fixed',200000.00,'2025-12-26 22:22:38','2026-01-26 22:22:38',100,1,'Active'),('b6481109-e26e-11f0-ba44-50ebf6d46ff9','PHUQUOC','Đảo Ngọc','Giảm 10% khách sạn PQ','Percentage',10.00,'2025-12-26 22:22:38','2026-03-26 22:22:38',300,3,'Active'),('c701ac41-e26a-11f0-ba44-50ebf6d46ff9','WELCOME','Chào bạn mới','Giảm 100k cho đơn đầu tiên','Fixed',100000.00,'2025-12-26 21:54:28','2026-12-26 21:54:28',1000,1,'Active'),('c701ac51-e26a-11f0-ba44-50ebf6d46ff9','SUMMER10','Hè rực rỡ','Giảm 10% tối đa 1 triệu','Percentage',10.00,'2025-12-26 21:54:28','2026-03-26 21:54:28',500,0,'Active'),('c701ac55-e26a-11f0-ba44-50ebf6d46ff9','VIP2025','Khách hàng VIP','Giảm 5% mọi đơn hàng','Percentage',5.00,'2025-12-26 21:54:28','2026-12-26 21:54:28',100,0,'Active'),('c701ac57-e26a-11f0-ba44-50ebf6d46ff9','NHOM5','Đi theo nhóm','Giảm 500k cho nhóm 5 người','Fixed',500000.00,'2025-12-26 21:54:28','2026-12-26 21:54:28',200,0,'Active'),('c701ac5a-e26a-11f0-ba44-50ebf6d46ff9','SINHNHAT','Quà sinh nhật','Giảm 200k tháng sinh nhật','Fixed',200000.00,'2025-12-26 21:54:28','2026-12-26 21:54:28',1000,0,'Active'),('f3220e33-2c1f-4238-9b18-ec4ec59b8836','DUCSUMMER','giảm giá cho đức','ok','Percentage',90.00,'2025-12-27 08:29:26','2025-12-30 00:00:00',10,3,'Active');
/*!40000 ALTER TABLE `vouchers` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-12-28 18:09:46
