<?php
namespace App\Core;

/**
 * Base abstract tool to enforce standardized JSON API structure.
 */
class Response {
    /**
     * Respond with a standard JSON success payload and an optional HTTP status code.
     */
    public static function json(array $data, int $statusCode = 200): void {
        http_response_code($statusCode);
        header('Content-Type: application/json; charset=UTF-8');
        
        // Prevent slash escaping for URLs and Unicode conversion, for cleaner JS client usage.
        echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        exit();
    }
    
    /**
     * Respond with a standard JSON error payload.
     */
    public static function error(string $message, int $statusCode = 400): void {
        self::json([
            'status' => 'error',
            'message' => $message
        ], $statusCode);
    }
}
