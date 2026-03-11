<?php
namespace App\Middleware;
use App\Core\Response;
use App\Utils\JWT;

class AuthGuard {
    public function handle(): void {
        $headers = function_exists('getallheaders') ? getallheaders() : [];
        $auth = $headers['Authorization'] ?? $headers['authorization'] ?? $_SERVER['HTTP_AUTHORIZATION'] ?? '';
        
        if (empty($auth) || !preg_match('/Bearer\s(\S+)/', $auth, $matches)) {
            Response::error('Unauthorized access. Missing or invalid Bearer token.', 401);
        }
        
        $jwt = $matches[1];
        $secret = $_ENV['JWT_SECRET'] ?? 'YOUR_SECRET_KEY_HERE';

        $decoded = JWT::decode($jwt, $secret);

        if (!$decoded) {
            Response::error('Unauthorized access. Token is invalid or expired.', 401);
        }

        // Make user available globally for the request
        global $authUser;
        $authUser = $decoded;
    }
}
