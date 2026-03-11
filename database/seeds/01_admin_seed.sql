-- 01_admin_seed.sql
-- Base seed for initial setup

INSERT INTO `admins` (`email`, `password_hash`, `role`, `first_name`, `last_name`)
VALUES
('hello@f-fida.example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'superadmin', 'Admin', 'f-fida')
ON DUPLICATE KEY UPDATE `last_name` = 'f-fida';
-- Password is 'password' (standard bcrypt dummy)
