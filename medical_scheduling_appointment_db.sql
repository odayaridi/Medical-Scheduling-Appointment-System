-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server version:               11.4.3-MariaDB - mariadb.org binary distribution
-- Server OS:                    Win64
-- HeidiSQL Version:             12.6.0.6765
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Dumping database structure for hospital_mangement_system_db
CREATE DATABASE IF NOT EXISTS `hospital_mangement_system_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci */;
USE `hospital_mangement_system_db`;

-- Dumping structure for table hospital_mangement_system_db.appointments
CREATE TABLE IF NOT EXISTS `appointments` (
  `appointment_id` int(11) NOT NULL AUTO_INCREMENT,
  `doctor_id` int(11) NOT NULL,
  `patient_id` int(11) NOT NULL,
  `appointment_status_id` int(11) NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`appointment_id`),
  KEY `doctor_id` (`doctor_id`),
  KEY `patient_id` (`patient_id`),
  KEY `appointment_status_id` (`appointment_status_id`),
  CONSTRAINT `appointments_ibfk_1` FOREIGN KEY (`doctor_id`) REFERENCES `users` (`user_id`),
  CONSTRAINT `appointments_ibfk_2` FOREIGN KEY (`patient_id`) REFERENCES `users` (`user_id`),
  CONSTRAINT `appointments_ibfk_3` FOREIGN KEY (`appointment_status_id`) REFERENCES `appointment_statuses` (`appointment_status_id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table hospital_mangement_system_db.appointments: ~2 rows (approximately)
INSERT INTO `appointments` (`appointment_id`, `doctor_id`, `patient_id`, `appointment_status_id`, `created_at`, `updated_at`) VALUES
	(1, 2, 3, 2, '2025-08-19 15:02:39', '2025-08-19 15:30:21'),
	(2, 2, 3, 3, '2025-08-19 15:06:00', '2025-08-19 16:07:51');

-- Dumping structure for table hospital_mangement_system_db.appointment_statuses
CREATE TABLE IF NOT EXISTS `appointment_statuses` (
  `appointment_status_id` int(11) NOT NULL AUTO_INCREMENT,
  `appointment_status_name` varchar(20) NOT NULL,
  PRIMARY KEY (`appointment_status_id`),
  UNIQUE KEY `appointment_status_name` (`appointment_status_name`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table hospital_mangement_system_db.appointment_statuses: ~3 rows (approximately)
INSERT INTO `appointment_statuses` (`appointment_status_id`, `appointment_status_name`) VALUES
	(3, 'Cancelled'),
	(2, 'Confirmed'),
	(1, 'Pending');

-- Dumping structure for table hospital_mangement_system_db.doctor_schedules
CREATE TABLE IF NOT EXISTS `doctor_schedules` (
  `doctor_id` int(11) NOT NULL,
  `schedule_id` int(11) NOT NULL,
  PRIMARY KEY (`doctor_id`,`schedule_id`),
  KEY `schedule_id` (`schedule_id`),
  CONSTRAINT `doctor_schedules_ibfk_1` FOREIGN KEY (`doctor_id`) REFERENCES `users` (`user_id`),
  CONSTRAINT `doctor_schedules_ibfk_2` FOREIGN KEY (`schedule_id`) REFERENCES `schedules` (`schedule_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table hospital_mangement_system_db.doctor_schedules: ~0 rows (approximately)
INSERT INTO `doctor_schedules` (`doctor_id`, `schedule_id`) VALUES
	(2, 1);

-- Dumping structure for table hospital_mangement_system_db.medical_records
CREATE TABLE IF NOT EXISTS `medical_records` (
  `medical_record_id` int(11) NOT NULL AUTO_INCREMENT,
  `appointment_id` int(11) NOT NULL,
  `diagnosis_text` text NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`medical_record_id`),
  KEY `appointment_id` (`appointment_id`),
  CONSTRAINT `medical_records_ibfk_1` FOREIGN KEY (`appointment_id`) REFERENCES `appointments` (`appointment_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table hospital_mangement_system_db.medical_records: ~0 rows (approximately)
INSERT INTO `medical_records` (`medical_record_id`, `appointment_id`, `diagnosis_text`, `created_at`) VALUES
	(1, 1, 'Report DOne', '2025-08-20 09:19:24');

-- Dumping structure for table hospital_mangement_system_db.permissions
CREATE TABLE IF NOT EXISTS `permissions` (
  `permission_id` int(11) NOT NULL AUTO_INCREMENT,
  `permission_name` varchar(100) NOT NULL,
  PRIMARY KEY (`permission_id`),
  UNIQUE KEY `permission_name` (`permission_name`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table hospital_mangement_system_db.permissions: ~11 rows (approximately)
INSERT INTO `permissions` (`permission_id`, `permission_name`) VALUES
	(6, 'book_appointment'),
	(8, 'cancel_booking_appointment'),
	(7, 'confirm_booking_appointment'),
	(12, 'delete_patient'),
	(9, 'get_all_doctor_appointments'),
	(3, 'get_doctors'),
	(2, 'get_patients'),
	(10, 'insert_medical_record'),
	(1, 'register_doctors'),
	(4, 'set_schedule'),
	(11, 'update_patient_profile'),
	(5, 'view_all_doctor_schedules');

-- Dumping structure for table hospital_mangement_system_db.roles
CREATE TABLE IF NOT EXISTS `roles` (
  `role_id` int(11) NOT NULL AUTO_INCREMENT,
  `role_name` varchar(50) NOT NULL,
  PRIMARY KEY (`role_id`),
  UNIQUE KEY `role_name` (`role_name`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table hospital_mangement_system_db.roles: ~3 rows (approximately)
INSERT INTO `roles` (`role_id`, `role_name`) VALUES
	(1, 'Admin'),
	(2, 'Doctor'),
	(3, 'Patient');

-- Dumping structure for table hospital_mangement_system_db.role_permissions
CREATE TABLE IF NOT EXISTS `role_permissions` (
  `role_id` int(11) NOT NULL,
  `permission_id` int(11) NOT NULL,
  PRIMARY KEY (`role_id`,`permission_id`),
  KEY `permission_id` (`permission_id`),
  CONSTRAINT `role_permissions_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`role_id`),
  CONSTRAINT `role_permissions_ibfk_2` FOREIGN KEY (`permission_id`) REFERENCES `permissions` (`permission_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table hospital_mangement_system_db.role_permissions: ~14 rows (approximately)
INSERT INTO `role_permissions` (`role_id`, `permission_id`) VALUES
	(1, 1),
	(1, 2),
	(1, 3),
	(2, 4),
	(2, 5),
	(3, 5),
	(3, 6),
	(2, 7),
	(2, 8),
	(1, 9),
	(2, 9),
	(2, 10),
	(3, 11),
	(1, 12);

-- Dumping structure for table hospital_mangement_system_db.schedules
CREATE TABLE IF NOT EXISTS `schedules` (
  `schedule_id` int(11) NOT NULL AUTO_INCREMENT,
  `weekday_id` int(11) NOT NULL,
  `start_time` time NOT NULL,
  `end_time` time NOT NULL,
  PRIMARY KEY (`schedule_id`),
  KEY `weekday_id` (`weekday_id`),
  CONSTRAINT `schedules_ibfk_1` FOREIGN KEY (`weekday_id`) REFERENCES `weekdays` (`weekday_id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table hospital_mangement_system_db.schedules: ~0 rows (approximately)
INSERT INTO `schedules` (`schedule_id`, `weekday_id`, `start_time`, `end_time`) VALUES
	(1, 2, '09:00:00', '17:00:00');

-- Dumping structure for table hospital_mangement_system_db.sessions
CREATE TABLE IF NOT EXISTS `sessions` (
  `sid` varchar(36) NOT NULL,
  `expires` datetime DEFAULT NULL,
  `data` text DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`sid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table hospital_mangement_system_db.sessions: ~0 rows (approximately)

-- Dumping structure for table hospital_mangement_system_db.users
CREATE TABLE IF NOT EXISTS `users` (
  `user_id` int(11) NOT NULL AUTO_INCREMENT,
  `user_first_name` varchar(100) NOT NULL,
  `user_last_name` varchar(100) NOT NULL,
  `user_email` varchar(100) NOT NULL,
  `user_password` text NOT NULL,
  `user_phone_number` varchar(20) DEFAULT NULL,
  `role_id` int(11) NOT NULL,
  `is_deleted` tinyint(1) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `user_email` (`user_email`),
  KEY `role_id` (`role_id`),
  CONSTRAINT `users_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`role_id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table hospital_mangement_system_db.users: ~5 rows (approximately)
INSERT INTO `users` (`user_id`, `user_first_name`, `user_last_name`, `user_email`, `user_password`, `user_phone_number`, `role_id`, `is_deleted`, `created_at`, `updated_at`) VALUES
	(1, 'John', 'Doe', 'john.doe@example.com', '$2b$10$k3ef8xZUY8P80okBZ/p7f.06GDtbgAZYcGjNVUHXYBnYhEtvCEhWu', '+1234567890', 1, 0, '2025-08-18 15:51:59', '2025-08-18 15:51:59'),
	(2, 'Sonia', 'Habili', 'soniahabili@example.com', '$2b$10$kdMg.FwpgLUGRtV0rSeZLO9bLonsnb.L6OOEKcKsepJyvgA7dwpp6', '+723877979', 2, 0, '2025-08-18 15:52:35', '2025-08-18 15:52:35'),
	(3, 'Rashad', 'Aridii', 'rashadaridi@gmail.com', '$2b$10$BzZnT5w3jAmmiFQAJtRmkOfdM1PBfs5DzphV1ObVCNl265MVMrBdi', '+1234567890', 3, 0, '2025-08-19 15:00:50', '2025-08-19 15:00:50'),
	(4, 'Rabih', 'Aridi', 'rabiharidi@gmail.com', 'rabiharidi', '+96176590558', 3, 1, '2025-08-20 10:25:45', '2025-08-20 12:55:54'),
	(5, 'Majida', 'Aridi', 'majidaaridi@gmail.com', '$2b$10$/.EulQuOqV3Ccpg1gOSJCevuvkMteAHfM4zKkEXwuFMgv8Da1z0TK', '+03197846', 3, 0, '2025-08-20 12:49:22', '2025-08-20 12:49:22'),
	(6, 'Oday', 'Aridi', 'odayaridi@gmail.com', '$2b$10$IcHMH3Jqei9mizFHOmdZj.ciH5WmjScIIyedb0NB2Eyg.OoLYitqq', '+03197846', 1, 0, '2025-08-20 12:51:49', '2025-08-20 12:51:49');

-- Dumping structure for table hospital_mangement_system_db.weekdays
CREATE TABLE IF NOT EXISTS `weekdays` (
  `weekday_id` int(11) NOT NULL AUTO_INCREMENT,
  `weekday_name` varchar(20) NOT NULL,
  PRIMARY KEY (`weekday_id`),
  UNIQUE KEY `weekday_name` (`weekday_name`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table hospital_mangement_system_db.weekdays: ~7 rows (approximately)
INSERT INTO `weekdays` (`weekday_id`, `weekday_name`) VALUES
	(5, 'Friday'),
	(1, 'Monday'),
	(6, 'Saturday'),
	(7, 'Sunday'),
	(4, 'Thursday'),
	(2, 'Tuesday'),
	(3, 'Wednesday');

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
