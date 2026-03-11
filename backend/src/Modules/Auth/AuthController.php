<?php
namespace App\Modules\Auth;
use App\Core\Response;
use App\Core\Database;
use App\Utils\JWT;

class AuthController {
    public function login(): void {
        $data = json_decode(file_get_contents('php://input'), true);
        $email = $data['email'] ?? '';
        $password = $data['password'] ?? '';

        if (empty($email) || empty($password)) {
            Response::error('Email and password are required', 400);
        }

        $db = Database::getConnection();
        $stmt = $db->prepare("SELECT id, email, password_hash, role, first_name, last_name FROM admins WHERE email = ? LIMIT 1");
        $stmt->execute([$email]);
        $user = $stmt->fetch();

        if (!$user) {
            Response::error('Invalid credentials', 401);
        }

        if (!password_verify($password, $user['password_hash'])) {
            Response::error('Invalid credentials', 401);
        }

        $secret = $_ENV['JWT_SECRET'] ?? 'YOUR_SECRET_KEY_HERE';
        
        $payload = [
            'sub' => $user['id'],
            'email' => $user['email'],
            'role' => $user['role']
        ];
        
        $token = JWT::encode($payload, $secret);

        unset($user['password_hash']);

        Response::json([
            'status' => 'success',
            'message' => 'Login successful',
            'data' => [
                'token' => $token,
                'user' => $user
            ]
        ]);
    }

    public function logout(): void {
        Response::json(['status' => 'success', 'message' => 'Logged out successfully', 'data' => null]);
    }

    public function me(): void {
        // me() usually returns the currently authenticated user session.
        // We get it from the request context set by AuthGuard
        global $authUser;
        if (isset($authUser)) {
            Response::json(['status' => 'success', 'data' => ['user' => $authUser]]);
        } else {
            Response::error('Unauthorized', 401);
        }
    }
}
