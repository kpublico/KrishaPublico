-- =====================================================================
-- KAP. Portfolio — Master's Activities Enhancement Migration
-- Adds optional `tags` and `sort_order` columns to `activities`.
-- Safe to run multiple times on existing `kap_portfolio_db` in MySQL Workbench.
-- =====================================================================

USE `kap_portfolio_db`;

-- Add `tags` column if missing
SET @col_tags_exists := (
  SELECT COUNT(*)
  FROM information_schema.COLUMNS
  WHERE TABLE_SCHEMA = DATABASE()
    AND TABLE_NAME = 'activities'
    AND COLUMN_NAME = 'tags'
);
SET @sql_add_tags := IF(
  @col_tags_exists = 0,
  'ALTER TABLE `activities` ADD COLUMN `tags` VARCHAR(255) NULL DEFAULT NULL AFTER `external_link`',
  'SELECT ''Column tags already exists'' AS info'
);
PREPARE stmt_tags FROM @sql_add_tags;
EXECUTE stmt_tags;
DEALLOCATE PREPARE stmt_tags;

-- Add `sort_order` column if missing
SET @col_order_exists := (
  SELECT COUNT(*)
  FROM information_schema.COLUMNS
  WHERE TABLE_SCHEMA = DATABASE()
    AND TABLE_NAME = 'activities'
    AND COLUMN_NAME = 'sort_order'
);
SET @sql_add_order := IF(
  @col_order_exists = 0,
  'ALTER TABLE `activities` ADD COLUMN `sort_order` INT NOT NULL DEFAULT 0 AFTER `status`',
  'SELECT ''Column sort_order already exists'' AS info'
);
PREPARE stmt_order FROM @sql_add_order;
EXECUTE stmt_order;
DEALLOCATE PREPARE stmt_order;

-- Add helpful index for custom ordering
SET @idx_order_exists := (
  SELECT COUNT(*)
  FROM information_schema.STATISTICS
  WHERE TABLE_SCHEMA = DATABASE()
    AND TABLE_NAME = 'activities'
    AND INDEX_NAME = 'idx_activities_sort_order'
);
SET @sql_add_idx := IF(
  @idx_order_exists = 0,
  'ALTER TABLE `activities` ADD KEY `idx_activities_sort_order` (`sort_order`, `activity_date`)',
  'SELECT ''Index idx_activities_sort_order already exists'' AS info'
);
PREPARE stmt_idx FROM @sql_add_idx;
EXECUTE stmt_idx;
DEALLOCATE PREPARE stmt_idx;
