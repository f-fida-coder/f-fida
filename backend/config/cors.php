<?php
// backend/config/cors.php
declare(strict_types=1);

return [
    'allowed_origins' => [
        $_ENV['FRONTEND_PUBLIC_URL'] ?? 'http://localhost:5173'
    ],
    'allowed_methods' => ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    'allowed_headers' => ['Content-Type', 'Authorization', 'X-Requested-With'],
    'max_age' => 3600
];
