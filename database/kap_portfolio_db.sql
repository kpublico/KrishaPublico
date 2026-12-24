-- =====================================================================
-- KAP. Portfolio — Master's Activities Management Module
-- Database Name: kap_portfolio_db
-- Engine: MySQL 8.0+ (Compatible with MySQL Workbench)
-- =====================================================================

CREATE DATABASE IF NOT EXISTS `kap_portfolio_db`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `kap_portfolio_db`;

-- ---------------------------------------------------------------------
-- TABLE 1: users
-- Stores authenticated administrators and optional viewer accounts.
-- Passwords MUST be stored as bcrypt hashes (never plaintext).
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `users` (
  `user_id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('admin', 'viewer') NOT NULL DEFAULT 'viewer',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `uq_users_email` (`email`),
  KEY `idx_users_role` (`role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- TABLE 2: activity_categories
-- Normalized lookup table for Master's activity classifications.
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `activity_categories` (
  `category_id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `category_name` VARCHAR(100) NOT NULL,
  `description` TEXT NULL,
  PRIMARY KEY (`category_id`),
  UNIQUE KEY `uq_activity_categories_name` (`category_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- TABLE 3: activities
-- Core table storing MSIT academic activities and milestones.
-- Every activity belongs to one category and one user.
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `activities` (
  `activity_id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `category_id` INT UNSIGNED NOT NULL,
  `user_id` INT UNSIGNED NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `description` TEXT NULL,
  `subject_name` VARCHAR(150) NOT NULL,
  `activity_date` DATE NOT NULL,
  `external_link` VARCHAR(500) NULL DEFAULT NULL,
  `tags` VARCHAR(255) NULL DEFAULT NULL,
  `status` ENUM('draft', 'published') NOT NULL DEFAULT 'published',
  `sort_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`activity_id`),
  KEY `idx_activities_category_id` (`category_id`),
  KEY `idx_activities_user_id` (`user_id`),
  KEY `idx_activities_status_date` (`status`, `activity_date`),
  FULLTEXT KEY `ft_activities_search` (`title`, `description`, `subject_name`),
  CONSTRAINT `fk_activities_category`
    FOREIGN KEY (`category_id`) REFERENCES `activity_categories` (`category_id`)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,
  CONSTRAINT `fk_activities_user`
    FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- TABLE 4: activity_media
-- Stores uploaded images and documents attached to each activity.
-- ON DELETE CASCADE automatically removes media metadata when parent
-- activity is deleted (backend also removes files from disk).
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `activity_media` (
  `media_id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `activity_id` INT UNSIGNED NOT NULL,
  `file_name` VARCHAR(255) NOT NULL,
  `file_path` VARCHAR(500) NOT NULL,
  `file_type` VARCHAR(100) NOT NULL,
  `media_type` ENUM('image', 'document') NOT NULL,
  `uploaded_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`media_id`),
  KEY `idx_activity_media_activity_id` (`activity_id`),
  KEY `idx_activity_media_type` (`media_type`),
  CONSTRAINT `fk_activity_media_activity`
    FOREIGN KEY (`activity_id`) REFERENCES `activities` (`activity_id`)
    ON UPDATE CASCADE
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- INITIAL DATA: 9 Activity Categories
-- ---------------------------------------------------------------------
INSERT INTO `activity_categories` (`category_name`, `description`) VALUES
  ('Academic Activities', 'Core coursework, laboratory tasks, case analyses, and written requirements.'),
  ('Class Presentations', 'Individual and panel presentations delivered in graduate IT courses.'),
  ('Research Activities', 'Literature reviews, proposals, methodology drafts, and research outputs.'),
  ('Seminars and Webinars', 'Academic forums, technical talks, and professional webinars attended.'),
  ('Workshops and Trainings', 'Hands-on technical workshops, bootcamps, and skill-building sessions.'),
  ('Group Activities', 'Collaborative team exercises, peer discussions, and joint deliverables.'),
  ('Projects and Outputs', 'Applied IT prototypes, software artifacts, and capstone deliverables.'),
  ('Certificates and Recognition', 'Certificates of participation, completion, and academic commendations.'),
  ('Other Activities', 'Additional MSIT milestones, community engagements, and academic events.')
ON DUPLICATE KEY UPDATE
  `description` = VALUES(`description`);

-- ---------------------------------------------------------------------
-- INITIAL ADMIN ACCOUNT PLACEHOLDER
-- Run `cd server && npm run seed` after configuring server/.env to set
-- or update the bcrypt-hashed password securely from your .env file.
-- Default email: admin@kap-portfolio.local
-- Default temporary password (created by seed script): ChangeMe!2026
-- ---------------------------------------------------------------------
INSERT INTO `users` (`username`, `email`, `password`, `role`)
SELECT 'Krisha Publico', 'admin@kap-portfolio.local', '$2a$10$REPLACE_WITH_NODE_SEED_SCRIPT_HASH_000000000000000000000', 'admin'
WHERE NOT EXISTS (
  SELECT 1 FROM `users` WHERE `email` = 'admin@kap-portfolio.local'
);

-- ---------------------------------------------------------------------
-- SAMPLE ACTIVITY RECORDS (Clearly marked as Sample Records for testing)
-- Replace or delete these from the Admin Panel once you add real entries.
-- ---------------------------------------------------------------------
SET @admin_id = (SELECT `user_id` FROM `users` WHERE `email` = 'admin@kap-portfolio.local' LIMIT 1);

INSERT INTO `activities` (`category_id`, `user_id`, `title`, `description`, `subject_name`, `activity_date`, `external_link`, `status`)
SELECT
  c.category_id,
  @admin_id,
  s.title,
  s.description,
  s.subject_name,
  s.activity_date,
  s.external_link,
  'published'
FROM (
  SELECT
    'Research Activities' AS cat_name,
    '[Sample] Research Proposal Presentation' AS title,
    'Sample placeholder entry demonstrating a graduate research proposal deck covering problem statement, related literature synthesis, methodology, and expected system evaluation metrics. Replace with your actual MSIT proposal details.' AS description,
    'Research Methods in IT' AS subject_name,
    '2026-09-18' AS activity_date,
    NULL AS external_link
  UNION ALL
  SELECT
    'Academic Activities',
    '[Sample] Advanced Database Systems Activities',
    'Sample placeholder entry showcasing normalization exercises, indexing strategies, query optimization labs, and ER schema modeling in MySQL Workbench. Replace with your actual coursework.' ,
    'Advanced Database Systems',
    '2026-08-29',
    NULL
  UNION ALL
  SELECT
    'Seminars and Webinars',
    '[Sample] Information Technology Seminars',
    'Sample placeholder entry for an IT seminar or webinar focusing on emerging trends in software engineering, cloud architecture, and digital transformation in education.',
    'Seminar in Information Technology',
    '2026-10-12',
    NULL
  UNION ALL
  SELECT
    'Group Activities',
    '[Sample] Academic Group Presentations',
    'Sample placeholder entry representing a collaborative team presentation analyzing enterprise IT governance frameworks and real-world system architectures.',
    'IT Governance & Management',
    '2026-10-03',
    NULL
  UNION ALL
  SELECT
    'Research Activities',
    '[Sample] Research and Technical Documentation',
    'Sample placeholder entry documenting technical architecture specifications, software requirement documents, and APA-formatted literature review notes.',
    'Software Engineering Concepts',
    '2026-11-06',
    NULL
  UNION ALL
  SELECT
    'Class Presentations',
    '[Sample] Classroom Demonstrations',
    'Sample placeholder entry for an interactive graduate classroom demonstration of API integration, data modeling, and responsive UI architecture.',
    'Web & Mobile Application Development',
    '2026-11-19',
    NULL
  UNION ALL
  SELECT
    'Workshops and Trainings',
    '[Sample] Workshops and Training Sessions',
    'Sample placeholder entry for a hands-on technical workshop covering modern full-stack development tools, version control workflows, and secure coding practices.',
    'Special Topics in IT',
    '2026-12-04',
    NULL
) AS s
INNER JOIN `activity_categories` c ON c.category_name = s.cat_name
WHERE NOT EXISTS (
  SELECT 1 FROM `activities` a WHERE a.title = s.title
);
