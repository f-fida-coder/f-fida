-- database/schema/current_schema.sql
-- ----------------------------------------------------------------------------
-- f-fida CMS Database Schema Structural Placeholder
-- ----------------------------------------------------------------------------
-- Objective:
-- This file serves to outline the complete schema in production after migrations
-- are executed. It provides a quick reference for developers directly viewing
-- the repository.
--
-- Modular Structure:
-- 1. Admins (CMS Authentication)
-- 2. Articles (Title, Slug, HTML Body, Markdown Block Drafts)
-- 3. Categories & Tags (Taxonomy / Folksonomy)
-- 4. Media (Gallery tracking via file_path, alt_text)
-- 5. Settings (Global KV limits, configs, AdSense variables)
-- 6. SEO Meta (Fallback meta definitions)
-- ----------------------------------------------------------------------------

SELECT 'Currently relying on /migrations directory for progressive structure building. Run migrations sequentially.' AS status;
