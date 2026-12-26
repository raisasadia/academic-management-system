-- MariaDB dump 10.19  Distrib 10.4.32-MariaDB, for Win64 (AMD64)
--
-- Host: 127.0.0.1    Database: academic-management-system
-- ------------------------------------------------------
-- Server version	10.4.32-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `academic_sessions`
--

DROP TABLE IF EXISTS `academic_sessions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `academic_sessions` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `session_name` varchar(20) NOT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Active',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `session_name` (`session_name`),
  KEY `fk_sessions_created_by` (`created_by`),
  KEY `fk_sessions_updated_by` (`updated_by`),
  CONSTRAINT `fk_sessions_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_sessions_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `academic_sessions`
--

LOCK TABLES `academic_sessions` WRITE;
/*!40000 ALTER TABLE `academic_sessions` DISABLE KEYS */;
INSERT INTO `academic_sessions` VALUES (1,'2024-2025','2024-07-01','2025-06-30','Completed',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(2,'2025-2026','2025-07-01','2026-06-30','Completed',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(3,'2026-2027','2026-07-01','2027-06-30','Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08');
/*!40000 ALTER TABLE `academic_sessions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `assessments`
--

DROP TABLE IF EXISTS `assessments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `assessments` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `course_offering_id` bigint(20) unsigned NOT NULL,
  `assessment_name` varchar(150) NOT NULL,
  `assessment_type` varchar(50) NOT NULL,
  `total_marks` decimal(7,2) NOT NULL,
  `weightage` decimal(5,2) DEFAULT NULL,
  `assessment_date` date DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Scheduled',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_assessments_offering` (`course_offering_id`),
  KEY `fk_assessments_created_by` (`created_by`),
  KEY `fk_assessments_updated_by` (`updated_by`),
  CONSTRAINT `fk_assessments_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_assessments_offering` FOREIGN KEY (`course_offering_id`) REFERENCES `course_offerings` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_assessments_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `assessments`
--

LOCK TABLES `assessments` WRITE;
/*!40000 ALTER TABLE `assessments` DISABLE KEYS */;
INSERT INTO `assessments` VALUES (1,1,'Quiz 1','Quiz',10.00,NULL,'2026-09-10','Published',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(2,1,'Midterm Examination','Midterm',30.00,NULL,'2026-10-15','Scheduled',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(3,3,'Assignment 1','Assignment',20.00,NULL,'2026-09-20','Published',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08');
/*!40000 ALTER TABLE `assessments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `attendance_records`
--

DROP TABLE IF EXISTS `attendance_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `attendance_records` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `attendance_session_id` bigint(20) unsigned NOT NULL,
  `student_id` bigint(20) unsigned NOT NULL,
  `attendance_status` varchar(20) NOT NULL DEFAULT 'Present',
  `remarks` varchar(255) DEFAULT NULL,
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_attendance_student` (`attendance_session_id`,`student_id`),
  KEY `fk_attendance_records_student` (`student_id`),
  KEY `fk_attendance_records_created_by` (`created_by`),
  KEY `fk_attendance_records_updated_by` (`updated_by`),
  CONSTRAINT `fk_attendance_records_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_attendance_records_session` FOREIGN KEY (`attendance_session_id`) REFERENCES `attendance_sessions` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_attendance_records_student` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_attendance_records_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `attendance_records`
--

LOCK TABLES `attendance_records` WRITE;
/*!40000 ALTER TABLE `attendance_records` DISABLE KEYS */;
INSERT INTO `attendance_records` VALUES (1,1,1,'Present',NULL,0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(2,2,1,'Absent','Absent without notice',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08');
/*!40000 ALTER TABLE `attendance_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `attendance_sessions`
--

DROP TABLE IF EXISTS `attendance_sessions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `attendance_sessions` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `course_offering_id` bigint(20) unsigned NOT NULL,
  `class_date` date NOT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Open',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_attendance_sessions_offering` (`course_offering_id`),
  KEY `fk_attendance_sessions_created_by` (`created_by`),
  KEY `fk_attendance_sessions_updated_by` (`updated_by`),
  CONSTRAINT `fk_attendance_sessions_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_attendance_sessions_offering` FOREIGN KEY (`course_offering_id`) REFERENCES `course_offerings` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_attendance_sessions_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `attendance_sessions`
--

LOCK TABLES `attendance_sessions` WRITE;
/*!40000 ALTER TABLE `attendance_sessions` DISABLE KEYS */;
INSERT INTO `attendance_sessions` VALUES (1,1,'2026-09-01','Completed',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(2,1,'2026-09-03','Completed',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(3,3,'2026-09-02','Completed',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08');
/*!40000 ALTER TABLE `attendance_sessions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `attendance_settings`
--

DROP TABLE IF EXISTS `attendance_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `attendance_settings` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `window_start` time NOT NULL DEFAULT '08:00:00',
  `window_end` time NOT NULL DEFAULT '10:00:00',
  `late_after` time DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Active',
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_att_settings_created_by` (`created_by`),
  KEY `fk_att_settings_updated_by` (`updated_by`),
  CONSTRAINT `fk_att_settings_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_att_settings_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `attendance_settings`
--

LOCK TABLES `attendance_settings` WRITE;
/*!40000 ALTER TABLE `attendance_settings` DISABLE KEYS */;
INSERT INTO `attendance_settings` VALUES (1,'08:00:00','10:00:00',NULL,'Active',NULL,NULL,'2026-12-17 09:39:51','2026-12-17 09:39:51');
/*!40000 ALTER TABLE `attendance_settings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `audit_logs`
--

DROP TABLE IF EXISTS `audit_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `audit_logs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) unsigned DEFAULT NULL,
  `action` varchar(50) NOT NULL,
  `table_name` varchar(64) NOT NULL,
  `record_id` bigint(20) unsigned DEFAULT NULL,
  `old_values` longtext DEFAULT NULL,
  `new_values` longtext DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idx_audit_table_record` (`table_name`,`record_id`),
  KEY `idx_audit_user` (`user_id`),
  KEY `idx_audit_created` (`created_at`),
  CONSTRAINT `fk_audit_logs_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `audit_logs`
--

LOCK TABLES `audit_logs` WRITE;
/*!40000 ALTER TABLE `audit_logs` DISABLE KEYS */;
/*!40000 ALTER TABLE `audit_logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `course_coordinators`
--

DROP TABLE IF EXISTS `course_coordinators`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `course_coordinators` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `department_id` bigint(20) unsigned NOT NULL,
  `academic_session_id` bigint(20) unsigned NOT NULL,
  `user_id` bigint(20) unsigned NOT NULL,
  `assigned_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Active',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `active_department_id` bigint(20) unsigned GENERATED ALWAYS AS (case when `is_archive` = 0 then `department_id` else NULL end) STORED,
  `active_session_id` bigint(20) unsigned GENERATED ALWAYS AS (case when `is_archive` = 0 then `academic_session_id` else NULL end) STORED,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_active_department_session` (`active_department_id`,`active_session_id`),
  KEY `fk_coordinators_user` (`user_id`),
  KEY `fk_coordinators_created_by` (`created_by`),
  KEY `fk_coordinators_updated_by` (`updated_by`),
  KEY `fk_coordinators_department` (`department_id`),
  KEY `fk_coordinators_session` (`academic_session_id`),
  CONSTRAINT `fk_coordinators_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_coordinators_department` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`),
  CONSTRAINT `fk_coordinators_session` FOREIGN KEY (`academic_session_id`) REFERENCES `academic_sessions` (`id`),
  CONSTRAINT `fk_coordinators_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_coordinators_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `course_coordinators`
--

LOCK TABLES `course_coordinators` WRITE;
/*!40000 ALTER TABLE `course_coordinators` DISABLE KEYS */;
INSERT INTO `course_coordinators` VALUES (1,1,3,2,'2026-07-01',NULL,'Active',0,1,3,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(2,2,3,3,'2026-07-01',NULL,'Active',0,2,3,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08');
/*!40000 ALTER TABLE `course_coordinators` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `course_offerings`
--

DROP TABLE IF EXISTS `course_offerings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `course_offerings` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `course_id` bigint(20) unsigned NOT NULL,
  `semester_id` bigint(20) unsigned NOT NULL,
  `teacher_id` bigint(20) unsigned DEFAULT NULL,
  `section_name` varchar(20) NOT NULL DEFAULT 'A',
  `capacity` smallint(5) unsigned DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Scheduled',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_course_semester_section` (`course_id`,`semester_id`,`section_name`),
  KEY `fk_offerings_semester` (`semester_id`),
  KEY `fk_offerings_teacher` (`teacher_id`),
  KEY `fk_offerings_created_by` (`created_by`),
  KEY `fk_offerings_updated_by` (`updated_by`),
  CONSTRAINT `fk_offerings_course` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_offerings_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_offerings_semester` FOREIGN KEY (`semester_id`) REFERENCES `semesters` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_offerings_teacher` FOREIGN KEY (`teacher_id`) REFERENCES `teachers` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_offerings_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `course_offerings`
--

LOCK TABLES `course_offerings` WRITE;
/*!40000 ALTER TABLE `course_offerings` DISABLE KEYS */;
INSERT INTO `course_offerings` VALUES (1,1,1,1,'A',40,'Ongoing',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(2,2,1,1,'A',25,'Ongoing',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(3,3,1,2,'A',35,'Ongoing',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08');
/*!40000 ALTER TABLE `course_offerings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `course_registrations`
--

DROP TABLE IF EXISTS `course_registrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `course_registrations` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `student_id` bigint(20) unsigned NOT NULL,
  `course_offering_id` bigint(20) unsigned NOT NULL,
  `registration_date` date DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Registered',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_student_offering` (`student_id`,`course_offering_id`),
  KEY `fk_registrations_offering` (`course_offering_id`),
  KEY `fk_registrations_created_by` (`created_by`),
  KEY `fk_registrations_updated_by` (`updated_by`),
  CONSTRAINT `fk_registrations_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_registrations_offering` FOREIGN KEY (`course_offering_id`) REFERENCES `course_offerings` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_registrations_student` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_registrations_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `course_registrations`
--

LOCK TABLES `course_registrations` WRITE;
/*!40000 ALTER TABLE `course_registrations` DISABLE KEYS */;
INSERT INTO `course_registrations` VALUES (1,1,1,'2026-08-15','Registered',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(2,1,2,'2026-08-15','Registered',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08');
/*!40000 ALTER TABLE `course_registrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `course_results`
--

DROP TABLE IF EXISTS `course_results`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `course_results` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `course_registration_id` bigint(20) unsigned NOT NULL,
  `total_marks` decimal(7,2) DEFAULT NULL,
  `grade` varchar(5) DEFAULT NULL,
  `grade_point` decimal(3,2) DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Draft',
  `reviewed_by` bigint(20) unsigned DEFAULT NULL,
  `reviewed_at` datetime DEFAULT NULL,
  `published_by` bigint(20) unsigned DEFAULT NULL,
  `published_at` datetime DEFAULT NULL,
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_course_result_registration` (`course_registration_id`),
  KEY `fk_course_results_reviewed_by` (`reviewed_by`),
  KEY `fk_course_results_published_by` (`published_by`),
  KEY `fk_course_results_created_by` (`created_by`),
  KEY `fk_course_results_updated_by` (`updated_by`),
  CONSTRAINT `fk_course_results_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_course_results_published_by` FOREIGN KEY (`published_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_course_results_registration` FOREIGN KEY (`course_registration_id`) REFERENCES `course_registrations` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_course_results_reviewed_by` FOREIGN KEY (`reviewed_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_course_results_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `course_results`
--

LOCK TABLES `course_results` WRITE;
/*!40000 ALTER TABLE `course_results` DISABLE KEYS */;
/*!40000 ALTER TABLE `course_results` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `courses`
--

DROP TABLE IF EXISTS `courses`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `courses` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `department_id` bigint(20) unsigned NOT NULL,
  `course_code` varchar(30) NOT NULL,
  `course_title` varchar(180) NOT NULL,
  `course_credit` decimal(4,2) NOT NULL DEFAULT 3.00,
  `course_type` varchar(50) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Active',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `course_code` (`course_code`),
  KEY `fk_courses_department` (`department_id`),
  KEY `fk_courses_created_by` (`created_by`),
  KEY `fk_courses_updated_by` (`updated_by`),
  CONSTRAINT `fk_courses_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_courses_department` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_courses_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `courses`
--

LOCK TABLES `courses` WRITE;
/*!40000 ALTER TABLE `courses` DISABLE KEYS */;
INSERT INTO `courses` VALUES (1,1,'CSE-1101','Introduction to Programming',3.00,'Theory',NULL,'Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(2,1,'CSE-1102','Programming Laboratory',1.50,'Lab',NULL,'Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(3,2,'ICE-1201','Data Communication',3.00,'Theory',NULL,'Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08');
/*!40000 ALTER TABLE `courses` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `daily_attendances`
--

DROP TABLE IF EXISTS `daily_attendances`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `daily_attendances` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `student_id` bigint(20) unsigned NOT NULL,
  `attendance_date` date NOT NULL,
  `submitted_at` datetime NOT NULL DEFAULT current_timestamp(),
  `attendance_status` varchar(20) NOT NULL DEFAULT 'Present',
  `is_corrected` tinyint(1) NOT NULL DEFAULT 0,
  `remarks` varchar(255) DEFAULT NULL,
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_student_day` (`student_id`,`attendance_date`),
  KEY `idx_daily_attendance_date` (`attendance_date`),
  KEY `fk_daily_att_created_by` (`created_by`),
  KEY `fk_daily_att_updated_by` (`updated_by`),
  CONSTRAINT `fk_daily_att_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_daily_att_student` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_daily_att_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `daily_attendances`
--

LOCK TABLES `daily_attendances` WRITE;
/*!40000 ALTER TABLE `daily_attendances` DISABLE KEYS */;
/*!40000 ALTER TABLE `daily_attendances` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `degree_programs`
--

DROP TABLE IF EXISTS `degree_programs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `degree_programs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `department_id` bigint(20) unsigned DEFAULT NULL,
  `program_code` varchar(20) NOT NULL,
  `program_name` varchar(180) NOT NULL,
  `degree_level` varchar(50) NOT NULL DEFAULT 'Undergraduate',
  `duration_years` tinyint(3) unsigned DEFAULT NULL,
  `total_hour` decimal(7,2) DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Active',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_program_code` (`program_code`),
  KEY `fk_programs_created_by` (`created_by`),
  KEY `fk_programs_updated_by` (`updated_by`),
  KEY `fk_programs_department` (`department_id`),
  CONSTRAINT `fk_programs_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_programs_department` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_programs_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `degree_programs`
--

LOCK TABLES `degree_programs` WRITE;
/*!40000 ALTER TABLE `degree_programs` DISABLE KEYS */;
INSERT INTO `degree_programs` VALUES (1,NULL,'BSc','Bachelor of Science','Undergraduate',4,160.00,'Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 09:03:09'),(2,NULL,'MSc','Master of Science','Undergraduate',4,160.00,'Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 09:03:09'),(3,NULL,'BA','Bachelor of Arts','Undergraduate',4,160.00,'Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 09:03:09'),(4,NULL,'MA','Master of Arts','Undergraduate',4,160.00,'Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 09:03:09');
/*!40000 ALTER TABLE `degree_programs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `departments`
--

DROP TABLE IF EXISTS `departments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `departments` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `faculty_id` bigint(20) unsigned NOT NULL,
  `department_code` varchar(10) NOT NULL,
  `department_name` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `department_head_user_id` bigint(20) unsigned DEFAULT NULL,
  `department_head_name` varchar(150) DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Active',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `department_code` (`department_code`),
  KEY `fk_departments_faculty` (`faculty_id`),
  KEY `fk_departments_head` (`department_head_user_id`),
  KEY `fk_departments_created_by` (`created_by`),
  KEY `fk_departments_updated_by` (`updated_by`),
  CONSTRAINT `fk_departments_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_departments_faculty` FOREIGN KEY (`faculty_id`) REFERENCES `faculties` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_departments_head` FOREIGN KEY (`department_head_user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_departments_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `departments`
--

LOCK TABLES `departments` WRITE;
/*!40000 ALTER TABLE `departments` DISABLE KEYS */;
INSERT INTO `departments` VALUES (1,1,'CSE','Computer Science and Engineering',NULL,2,'Dr. Mahmud Hasan','Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(2,1,'ICE','Information and Communication Engineering',NULL,3,'Farhana Akter','Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(3,1,'EEE','Electrical and Electronic Engineering',NULL,2,'Dr. Mahmud Hasan','Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(4,2,'BBA','Business Administration',NULL,NULL,NULL,'Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(6,4,'PHR','Pharmacy',NULL,NULL,NULL,'Active',0,NULL,NULL,'2026-12-19 04:52:59','2026-12-19 04:52:59');
/*!40000 ALTER TABLE `departments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `faculties`
--

DROP TABLE IF EXISTS `faculties`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `faculties` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `faculty_code` varchar(20) NOT NULL,
  `faculty_name` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `faculty_head_user_id` bigint(20) unsigned DEFAULT NULL,
  `faculty_head_name` varchar(150) DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Active',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `faculty_code` (`faculty_code`),
  KEY `fk_faculties_head` (`faculty_head_user_id`),
  KEY `fk_faculties_created_by` (`created_by`),
  KEY `fk_faculties_updated_by` (`updated_by`),
  CONSTRAINT `fk_faculties_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_faculties_head` FOREIGN KEY (`faculty_head_user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_faculties_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `faculties`
--

LOCK TABLES `faculties` WRITE;
/*!40000 ALTER TABLE `faculties` DISABLE KEYS */;
INSERT INTO `faculties` VALUES (1,'FET','Faculty of Engineering and Technology',NULL,2,'Dr. Mahmud Hasan','Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(2,'FBS','Faculty of Business Studies',NULL,NULL,NULL,'Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(3,'ENG','Faculty of Engineering',NULL,NULL,NULL,'Active',0,NULL,NULL,'2026-12-17 10:14:34','2026-12-17 10:14:34'),(4,'PHAR','Faculty of Pharmacy',NULL,NULL,NULL,'Active',0,NULL,NULL,'2026-12-17 10:14:34','2026-12-17 10:14:34');
/*!40000 ALTER TABLE `faculties` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `grading_scales`
--

DROP TABLE IF EXISTS `grading_scales`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `grading_scales` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `grade` varchar(5) NOT NULL,
  `min_marks` decimal(5,2) NOT NULL,
  `max_marks` decimal(5,2) NOT NULL,
  `grade_point` decimal(3,2) NOT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Active',
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_grade` (`grade`),
  KEY `fk_grading_created_by` (`created_by`),
  KEY `fk_grading_updated_by` (`updated_by`),
  CONSTRAINT `fk_grading_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_grading_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `grading_scales`
--

LOCK TABLES `grading_scales` WRITE;
/*!40000 ALTER TABLE `grading_scales` DISABLE KEYS */;
INSERT INTO `grading_scales` VALUES (1,'A+',80.00,100.00,4.00,'Active',NULL,NULL,'2026-12-17 09:39:51','2026-12-17 09:39:51'),(2,'A',75.00,79.99,3.75,'Active',NULL,NULL,'2026-12-17 09:39:51','2026-12-17 09:39:51'),(3,'A-',70.00,74.99,3.50,'Active',NULL,NULL,'2026-12-17 09:39:51','2026-12-17 09:39:51'),(4,'B+',65.00,69.99,3.25,'Active',NULL,NULL,'2026-12-17 09:39:51','2026-12-17 09:39:51'),(5,'B',60.00,64.99,3.00,'Active',NULL,NULL,'2026-12-17 09:39:51','2026-12-17 09:39:51'),(6,'B-',55.00,59.99,2.75,'Active',NULL,NULL,'2026-12-17 09:39:51','2026-12-17 09:39:51'),(7,'C+',50.00,54.99,2.50,'Active',NULL,NULL,'2026-12-17 09:39:51','2026-12-17 09:39:51'),(8,'C',45.00,49.99,2.25,'Active',NULL,NULL,'2026-12-17 09:39:51','2026-12-17 09:39:51'),(9,'D',40.00,44.99,2.00,'Active',NULL,NULL,'2026-12-17 09:39:51','2026-12-17 09:39:51'),(10,'F',0.00,39.99,0.00,'Active',NULL,NULL,'2026-12-17 09:39:51','2026-12-17 09:39:51');
/*!40000 ALTER TABLE `grading_scales` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `guardians`
--

DROP TABLE IF EXISTS `guardians`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `guardians` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `student_id` bigint(20) unsigned NOT NULL,
  `full_name` varchar(150) NOT NULL,
  `relationship` varchar(50) DEFAULT NULL,
  `phone` varchar(25) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `occupation` varchar(100) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `is_primary` tinyint(1) NOT NULL DEFAULT 0,
  `primary_student_id` bigint(20) unsigned GENERATED ALWAYS AS (case when `is_primary` = 1 and `is_archive` = 0 then `student_id` else NULL end) STORED,
  `status` varchar(20) NOT NULL DEFAULT 'Active',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_guardian_one_primary` (`primary_student_id`),
  KEY `fk_guardians_created_by` (`created_by`),
  KEY `fk_guardians_updated_by` (`updated_by`),
  KEY `fk_guardians_student` (`student_id`),
  CONSTRAINT `fk_guardians_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_guardians_student` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`),
  CONSTRAINT `fk_guardians_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `guardians`
--

LOCK TABLES `guardians` WRITE;
/*!40000 ALTER TABLE `guardians` DISABLE KEYS */;
INSERT INTO `guardians` VALUES (1,1,'Abdul Rahman','Father','+8801800000001','abdul.rahman@example.com','Teacher','Cumilla, Bangladesh',1,1,'Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(2,1,'Ayesha Begum','Mother','+8801800000002','ayesha.mother@example.com','Housewife','Cumilla, Bangladesh',0,NULL,'Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(3,2,'Jamal Uddin','Father','+8801800000003','jamal.uddin@example.com','Business','Noakhali, Bangladesh',1,2,'Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08');
/*!40000 ALTER TABLE `guardians` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notice_attachments`
--

DROP TABLE IF EXISTS `notice_attachments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `notice_attachments` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `notice_id` bigint(20) unsigned NOT NULL,
  `file_name` varchar(255) NOT NULL,
  `file_path` varchar(500) NOT NULL,
  `mime_type` varchar(100) DEFAULT NULL,
  `file_size` int(10) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_notice_attachments_notice` (`notice_id`),
  CONSTRAINT `fk_notice_attachments_notice` FOREIGN KEY (`notice_id`) REFERENCES `notices` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notice_attachments`
--

LOCK TABLES `notice_attachments` WRITE;
/*!40000 ALTER TABLE `notice_attachments` DISABLE KEYS */;
/*!40000 ALTER TABLE `notice_attachments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notices`
--

DROP TABLE IF EXISTS `notices`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `notices` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(200) NOT NULL,
  `body` text NOT NULL,
  `audience` varchar(50) NOT NULL DEFAULT 'All',
  `course_offering_id` bigint(20) unsigned DEFAULT NULL,
  `published_at` datetime DEFAULT NULL,
  `expires_at` datetime DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Draft',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `fk_notices_created_by` (`created_by`),
  KEY `fk_notices_updated_by` (`updated_by`),
  KEY `fk_notices_offering` (`course_offering_id`),
  CONSTRAINT `fk_notices_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_notices_offering` FOREIGN KEY (`course_offering_id`) REFERENCES `course_offerings` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_notices_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notices`
--

LOCK TABLES `notices` WRITE;
/*!40000 ALTER TABLE `notices` DISABLE KEYS */;
INSERT INTO `notices` VALUES (1,'Welcome to the New Academic Session','Welcome students to the 2026-2027 academic session.','All',NULL,'2026-08-01 09:00:00','2026-12-31 23:59:59','Published',0,1,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(2,'Midterm Examination Notice','The midterm examination schedule will be published soon.','Students',NULL,NULL,NULL,'Draft',0,1,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08');
/*!40000 ALTER TABLE `notices` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `permissions`
--

DROP TABLE IF EXISTS `permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `permissions` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `label` varchar(150) NOT NULL,
  `module` varchar(50) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_permission_name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `permissions`
--

LOCK TABLES `permissions` WRITE;
/*!40000 ALTER TABLE `permissions` DISABLE KEYS */;
INSERT INTO `permissions` VALUES (1,'users.manage','Manage users','users','2026-12-17 09:39:51','2026-12-17 09:39:51'),(2,'roles.manage','Manage roles and permissions','users','2026-12-17 09:39:51','2026-12-17 09:39:51'),(3,'departments.manage','Manage departments and programs','academic','2026-12-17 09:39:51','2026-12-17 09:39:51'),(4,'sessions.manage','Manage academic years/semesters','academic','2026-12-17 09:39:51','2026-12-17 09:39:51'),(5,'courses.manage','Manage courses and offerings','academic','2026-12-17 09:39:51','2026-12-17 09:39:51'),(6,'teachers.assign','Assign teachers','academic','2026-12-17 09:39:51','2026-12-17 09:39:51'),(7,'enrollment.manage','Enroll students','academic','2026-12-17 09:39:51','2026-12-17 09:39:51'),(8,'students.view','View student information','students','2026-12-17 09:39:51','2026-12-17 09:39:51'),(9,'attendance.view','View daily attendance','attendance','2026-12-17 09:39:51','2026-12-17 09:39:51'),(10,'attendance.correct','Correct attendance','attendance','2026-12-17 09:39:51','2026-12-17 09:39:51'),(11,'assessments.manage','Manage assessments','results','2026-12-17 09:39:51','2026-12-17 09:39:51'),(12,'marks.enter','Enter marks','results','2026-12-17 09:39:51','2026-12-17 09:39:51'),(13,'results.publish','Publish results','results','2026-12-17 09:39:51','2026-12-17 09:39:51'),(14,'notices.manage','Manage university notices','notices','2026-12-17 09:39:51','2026-12-17 09:39:51'),(15,'course_notices.manage','Manage course notices','notices','2026-12-17 09:39:51','2026-12-17 09:39:51'),(16,'reports.view','View reports','reports','2026-12-17 09:39:51','2026-12-17 09:39:51');
/*!40000 ALTER TABLE `permissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `program_courses`
--

DROP TABLE IF EXISTS `program_courses`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `program_courses` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `program_id` bigint(20) unsigned NOT NULL,
  `course_id` bigint(20) unsigned NOT NULL,
  `semester_number` tinyint(3) unsigned DEFAULT NULL,
  `is_required` tinyint(1) NOT NULL DEFAULT 1,
  `status` varchar(20) NOT NULL DEFAULT 'Active',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_program_course` (`program_id`,`course_id`),
  KEY `fk_program_courses_course` (`course_id`),
  KEY `fk_program_courses_created_by` (`created_by`),
  KEY `fk_program_courses_updated_by` (`updated_by`),
  CONSTRAINT `fk_program_courses_course` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_program_courses_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_program_courses_program` FOREIGN KEY (`program_id`) REFERENCES `degree_programs` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_program_courses_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `program_courses`
--

LOCK TABLES `program_courses` WRITE;
/*!40000 ALTER TABLE `program_courses` DISABLE KEYS */;
/*!40000 ALTER TABLE `program_courses` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `role_permissions`
--

DROP TABLE IF EXISTS `role_permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `role_permissions` (
  `role_id` bigint(20) unsigned NOT NULL,
  `permission_id` bigint(20) unsigned NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`role_id`,`permission_id`),
  KEY `fk_role_permissions_permission` (`permission_id`),
  CONSTRAINT `fk_role_permissions_permission` FOREIGN KEY (`permission_id`) REFERENCES `permissions` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_role_permissions_role` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `role_permissions`
--

LOCK TABLES `role_permissions` WRITE;
/*!40000 ALTER TABLE `role_permissions` DISABLE KEYS */;
/*!40000 ALTER TABLE `role_permissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `roles` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Active',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES (1,'Super Admin','Full system access','Active',0,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(2,'Admin','Academic administration','Active',0,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(3,'Teacher','Teaching and course management','Active',0,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(4,'Student','Student portal access','Active',0,'2026-12-17 06:53:08','2026-12-17 06:53:08');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `semester_results`
--

DROP TABLE IF EXISTS `semester_results`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `semester_results` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `student_id` bigint(20) unsigned NOT NULL,
  `semester_id` bigint(20) unsigned NOT NULL,
  `total_credits` decimal(5,2) NOT NULL DEFAULT 0.00,
  `gpa` decimal(3,2) DEFAULT NULL,
  `cgpa` decimal(3,2) DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Draft',
  `published_at` datetime DEFAULT NULL,
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_student_semester_result` (`student_id`,`semester_id`),
  KEY `fk_semester_results_semester` (`semester_id`),
  KEY `fk_semester_results_created_by` (`created_by`),
  KEY `fk_semester_results_updated_by` (`updated_by`),
  CONSTRAINT `fk_semester_results_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_semester_results_semester` FOREIGN KEY (`semester_id`) REFERENCES `semesters` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_semester_results_student` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_semester_results_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `semester_results`
--

LOCK TABLES `semester_results` WRITE;
/*!40000 ALTER TABLE `semester_results` DISABLE KEYS */;
/*!40000 ALTER TABLE `semester_results` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `semesters`
--

DROP TABLE IF EXISTS `semesters`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `semesters` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `academic_session_id` bigint(20) unsigned NOT NULL,
  `semester_name` varchar(50) NOT NULL,
  `semester_number` tinyint(3) unsigned NOT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Upcoming',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_semester_session_number` (`academic_session_id`,`semester_number`),
  KEY `fk_semesters_created_by` (`created_by`),
  KEY `fk_semesters_updated_by` (`updated_by`),
  CONSTRAINT `fk_semesters_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_semesters_session` FOREIGN KEY (`academic_session_id`) REFERENCES `academic_sessions` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_semesters_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `semesters`
--

LOCK TABLES `semesters` WRITE;
/*!40000 ALTER TABLE `semesters` DISABLE KEYS */;
INSERT INTO `semesters` VALUES (1,3,'1st Semester',1,'2026-07-01','2026-12-31','Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(2,3,'2nd Semester',2,'2027-01-01','2027-06-30','Upcoming',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08');
/*!40000 ALTER TABLE `semesters` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `student_results`
--

DROP TABLE IF EXISTS `student_results`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `student_results` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `assessment_id` bigint(20) unsigned NOT NULL,
  `student_id` bigint(20) unsigned NOT NULL,
  `course_id` bigint(20) unsigned NOT NULL,
  `semester_id` bigint(20) unsigned NOT NULL,
  `department_id` bigint(20) unsigned NOT NULL,
  `teacher_id` bigint(20) unsigned DEFAULT NULL,
  `total_marks` decimal(7,2) NOT NULL,
  `marks_obtained` decimal(7,2) DEFAULT NULL,
  `grade` varchar(5) DEFAULT NULL,
  `remarks` varchar(255) DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Pending',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_assessment_student` (`assessment_id`,`student_id`),
  KEY `fk_results_student` (`student_id`),
  KEY `fk_results_course` (`course_id`),
  KEY `fk_results_semester` (`semester_id`),
  KEY `fk_results_department` (`department_id`),
  KEY `fk_results_teacher` (`teacher_id`),
  KEY `fk_results_created_by` (`created_by`),
  KEY `fk_results_updated_by` (`updated_by`),
  CONSTRAINT `fk_results_assessment` FOREIGN KEY (`assessment_id`) REFERENCES `assessments` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_results_course` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_results_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_results_department` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_results_semester` FOREIGN KEY (`semester_id`) REFERENCES `semesters` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_results_student` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_results_teacher` FOREIGN KEY (`teacher_id`) REFERENCES `teachers` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_results_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `student_results`
--

LOCK TABLES `student_results` WRITE;
/*!40000 ALTER TABLE `student_results` DISABLE KEYS */;
INSERT INTO `student_results` VALUES (1,1,1,1,1,1,1,10.00,8.50,'A',NULL,'Published',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08');
/*!40000 ALTER TABLE `student_results` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `students`
--

DROP TABLE IF EXISTS `students`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `students` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) unsigned DEFAULT NULL,
  `student_id` varchar(30) NOT NULL,
  `department_id` bigint(20) unsigned NOT NULL,
  `program_id` bigint(20) unsigned DEFAULT NULL,
  `semester_id` bigint(20) unsigned DEFAULT NULL,
  `academic_session_id` bigint(20) unsigned DEFAULT NULL,
  `full_name` varchar(150) NOT NULL,
  `date_of_birth` date DEFAULT NULL,
  `gender` varchar(20) DEFAULT NULL,
  `blood_group` varchar(5) DEFAULT NULL,
  `personal_email` varchar(150) DEFAULT NULL,
  `edu_email_status` varchar(20) NOT NULL DEFAULT 'Not Requested',
  `university_email` varchar(150) DEFAULT NULL,
  `phone` varchar(25) DEFAULT NULL,
  `admission_date` date DEFAULT NULL,
  `present_address` text DEFAULT NULL,
  `permanent_address` text DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Active',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `student_id` (`student_id`),
  UNIQUE KEY `user_id` (`user_id`),
  UNIQUE KEY `university_email` (`university_email`),
  KEY `idx_students_department` (`department_id`),
  KEY `idx_students_session` (`academic_session_id`),
  KEY `fk_students_created_by` (`created_by`),
  KEY `fk_students_updated_by` (`updated_by`),
  KEY `fk_students_semester` (`semester_id`),
  KEY `idx_students_program` (`program_id`),
  CONSTRAINT `fk_students_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_students_department` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_students_program` FOREIGN KEY (`program_id`) REFERENCES `degree_programs` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_students_semester` FOREIGN KEY (`semester_id`) REFERENCES `semesters` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_students_session` FOREIGN KEY (`academic_session_id`) REFERENCES `academic_sessions` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_students_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_students_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `students`
--

LOCK TABLES `students` WRITE;
/*!40000 ALTER TABLE `students` DISABLE KEYS */;
INSERT INTO `students` VALUES (1,4,'CSE26001',1,NULL,1,3,'Ayesha Rahman','2005-02-14','Female','B+','ayesha.rahman@example.com','Not Requested',NULL,'+8801700000001','2026-08-10','Dhaka, Bangladesh','Cumilla, Bangladesh','Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 09:11:08'),(2,5,'EEE26001',3,NULL,NULL,3,'Nusrat Jahan','2004-11-03','Female','A+','nusrat.jahan@example.com','Not Requested',NULL,'+8801700000002','2026-08-10','Chattogram, Bangladesh','Noakhali, Bangladesh','Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 09:11:27');
/*!40000 ALTER TABLE `students` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `teachers`
--

DROP TABLE IF EXISTS `teachers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `teachers` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) unsigned DEFAULT NULL,
  `department_id` bigint(20) unsigned NOT NULL,
  `full_name` varchar(150) NOT NULL,
  `email` varchar(150) DEFAULT NULL,
  `phone` varchar(25) DEFAULT NULL,
  `designation` varchar(100) DEFAULT NULL,
  `joining_date` date DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Active',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `user_id` (`user_id`),
  UNIQUE KEY `email` (`email`),
  KEY `fk_teachers_department` (`department_id`),
  KEY `fk_teachers_created_by` (`created_by`),
  KEY `fk_teachers_updated_by` (`updated_by`),
  CONSTRAINT `fk_teachers_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_teachers_department` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_teachers_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_teachers_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `teachers`
--

LOCK TABLES `teachers` WRITE;
/*!40000 ALTER TABLE `teachers` DISABLE KEYS */;
INSERT INTO `teachers` VALUES (1,2,1,'Dr. Mahmud Hasan','mahmud.hasan@university.edu','+8801900000001','Associate Professor','2018-01-10','Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(2,3,2,'Farhana Akter','farhana.akter@university.edu','+8801900000002','Assistant Professor','2020-03-15','Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08');
/*!40000 ALTER TABLE `teachers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `users` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `role_id` bigint(20) unsigned NOT NULL,
  `name` varchar(150) NOT NULL,
  `username` varchar(80) NOT NULL,
  `email` varchar(150) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `last_login_at` timestamp NULL DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Pending',
  `is_archive` tinyint(1) NOT NULL DEFAULT 0,
  `created_by` bigint(20) unsigned DEFAULT NULL,
  `updated_by` bigint(20) unsigned DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `email` (`email`),
  KEY `fk_users_role` (`role_id`),
  KEY `fk_users_created_by` (`created_by`),
  KEY `fk_users_updated_by` (`updated_by`),
  CONSTRAINT `fk_users_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_users_role` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `fk_users_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,1,'System Administrator','admin','admin@example.com','REPLACE_WITH_LARAVEL_BCRYPT_HASH',NULL,NULL,NULL,'Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(2,3,'Dr. Mahmud Hasan','mahmud.hasan','mahmud.hasan@university.edu','REPLACE_WITH_LARAVEL_BCRYPT_HASH',NULL,NULL,NULL,'Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(3,3,'Farhana Akter','farhana.akter','farhana.akter@university.edu','REPLACE_WITH_LARAVEL_BCRYPT_HASH',NULL,NULL,NULL,'Active',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(4,4,'Ayesha Rahman','CSE26001','ayesha.rahman@example.com','REPLACE_WITH_LARAVEL_BCRYPT_HASH',NULL,NULL,NULL,'Pending',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08'),(5,4,'Nusrat Jahan','EEE26001','nusrat.jahan@example.com','REPLACE_WITH_LARAVEL_BCRYPT_HASH',NULL,NULL,NULL,'Pending',0,NULL,NULL,'2026-12-17 06:53:08','2026-12-17 06:53:08');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'academic-management-system'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed
