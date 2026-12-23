-- =====================================================================
-- Public Project Publishing & Server Deployment — Schema Migration
-- Database: kap_portfolio_db (MySQL 8.0+)
-- =====================================================================

USE `kap_portfolio_db`;

CREATE TABLE IF NOT EXISTS `projects` (
  `project_id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED NOT NULL,
  `slug` VARCHAR(160) NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `full_title` VARCHAR(350) NULL DEFAULT NULL,
  `category` VARCHAR(120) NOT NULL,
  `description` TEXT NULL,
  `technologies` VARCHAR(500) NOT NULL,
  `impact_context` VARCHAR(255) NULL DEFAULT NULL,
  `thumbnail_path` VARCHAR(500) NULL DEFAULT NULL,
  `live_url` VARCHAR(500) NULL DEFAULT NULL,
  `github_url` VARCHAR(500) NULL DEFAULT NULL,
  `status` ENUM('draft', 'published') NOT NULL DEFAULT 'published',
  `is_featured` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`project_id`),
  UNIQUE KEY `uq_projects_slug` (`slug`),
  KEY `idx_projects_user_id` (`user_id`),
  KEY `idx_projects_status_featured` (`status`, `is_featured`),
  CONSTRAINT `fk_projects_user`
    FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `project_files` (
  `file_id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `project_id` INT UNSIGNED NOT NULL,
  `file_name` VARCHAR(255) NOT NULL,
  `file_path` VARCHAR(500) NOT NULL,
  `file_type` VARCHAR(120) NOT NULL,
  `file_kind` ENUM('image', 'document', 'archive') NOT NULL,
  `uploaded_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`file_id`),
  KEY `idx_project_files_project_id` (`project_id`),
  KEY `idx_project_files_kind` (`file_kind`),
  CONSTRAINT `fk_project_files_project`
    FOREIGN KEY (`project_id`) REFERENCES `projects` (`project_id`)
    ON UPDATE CASCADE
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed existing featured projects (MannalonApp & TreeSure) idempotently
SET @admin_id = (SELECT `user_id` FROM `users` WHERE `role` = 'admin' ORDER BY `user_id` ASC LIMIT 1);

INSERT INTO `projects`
  (`user_id`, `slug`, `title`, `full_title`, `category`, `description`, `technologies`, `impact_context`, `thumbnail_path`, `live_url`, `github_url`, `status`, `is_featured`)
SELECT
  @admin_id,
  s.slug,
  s.title,
  s.full_title,
  s.category,
  s.description,
  s.technologies,
  s.impact_context,
  s.thumbnail_path,
  s.live_url,
  s.github_url,
  'published',
  1
FROM (
  SELECT
    'mannalonapp' AS slug,
    'MannalonApp' AS title,
    'Mainstreaming Applications for Next-generation Navigation in Agriculture and Livelihoods, Optimizing with New Agri-tech Practices and Platforms' AS full_title,
    'Web-Based Mobile-Responsive Platform' AS category,
    'A web-based mobile-responsive agricultural platform designed to support rice farmers in Aparri, Cagayan through digital farm management, agricultural information, market price monitoring, weather information, and AI-assisted agricultural inquiries.' AS description,
    'Laravel, PHP, MySQL, JavaScript, HTML, CSS' AS technologies,
    'Supporting rice farmers in Aparri, Cagayan' AS impact_context,
    '/images/projects/mannalonapp-preview.jpg' AS thumbnail_path,
    NULL AS live_url,
    'https://github.com/kpublico/Mannalon-App' AS github_url
  UNION ALL
  SELECT
    'treesure',
    'TreeSure',
    'Tree Inventory, Monitoring, and Management System',
    'Mobile & Cloud Information System',
    'A digital system designed to improve tree inventory, monitoring, mapping, identification, and sustainable resource management through digital technology.',
    'Flutter, Firebase, Dart',
    'Sustainable tree inventory & mapping',
    '/images/projects/treesure-preview.jpg',
    NULL,
    'https://github.com/kpublico/TreeSure-Admin'
) AS s
WHERE @admin_id IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM `projects` p WHERE p.slug = s.slug
  );
