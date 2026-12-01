<?php
// ============================================================================
// AuthController - Registration, Login, Session Introspection
// ============================================================================

class AuthController {
    public static function register(): void {
        $pdo = get_db();
        $body = get_json_body();

        $name = trim($body['name'] ?? '');
        $email = strtolower(trim($body['email'] ?? ''));
        $password = $body['password'] ?? '';
        $phone = trim($body['phone'] ?? '');
        $role = $body['role'] ?? 'customer';
        if (!in_array($role, ['customer', 'artisan', 'admin'], true)) {
            $role = 'customer';
        }

        if ($name === '' || $email === '' || $password === '') {
            json_response(['success' => false, 'message' => 'Name, email, and password are required fields.'], 400);
        }

        $stmt = $pdo->prepare('SELECT id FROM users WHERE LOWER(email) = ? LIMIT 1');
        $stmt->execute([$email]);
        if ($stmt->fetch()) {
            json_response(['success' => false, 'message' => 'An account with this email address already exists.'], 409);
        }

        $userId = generate_uuid();
        $hashedPassword = password_hash($password, PASSWORD_BCRYPT);

        $pdo->beginTransaction();
        try {
            $stmtUser = $pdo->prepare('INSERT INTO users (id, name, email, password, phone, role) VALUES (?, ?, ?, ?, ?, ?)');
            $stmtUser->execute([$userId, $name, $email, $hashedPassword, $phone, $role]);

            $newArtisan = null;
            if ($role === 'artisan') {
                $artisanId = generate_uuid();
                $location = trim($body['location'] ?? 'Karnataka, India');
                $district = trim($body['district'] ?? '');
                $state = trim($body['state'] ?? 'Karnataka');
                $craftType = trim($body['craft_type'] ?? 'Traditional Handicrafts');
                $experience = (int)($body['experience'] ?? 1);
                $description = trim($body['description'] ?? 'Skilled local artisan crafting authentic handmade goods.');
                $latitude = (float)($body['latitude'] ?? 14.4258);
                $longitude = (float)($body['longitude'] ?? 74.4172);
                $profileImage = trim($body['profile_image'] ?? '/images/products/bamboo-basket.jpg');

                $stmtArt = $pdo->prepare(
                    'INSERT INTO artisans (id, user_id, name, profile_image, location, district, state, craft_type, experience, description, latitude, longitude, verification_status)
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
                );
                $stmtArt->execute([
                    $artisanId, $userId, $name, $profileImage, $location, $district, $state,
                    $craftType, $experience, $description, $latitude, $longitude, 'approved'
                ]);

                $stmtFetchArt = $pdo->prepare('SELECT * FROM artisans WHERE id = ?');
                $stmtFetchArt->execute([$artisanId]);
                $newArtisan = $stmtFetchArt->fetch();
            } elseif ($role === 'admin') {
                $adminId = generate_uuid();
                $stmtAdm = $pdo->prepare('INSERT INTO admins (id, user_id, name, email) VALUES (?, ?, ?, ?)');
                $stmtAdm->execute([$adminId, $userId, $name, $email]);
            }

            $pdo->commit();

            $token = jwt_encode([
                'id' => $userId,
                'name' => $name,
                'email' => $email,
                'role' => $role,
                'artisanId' => $newArtisan['id'] ?? null
            ]);

            json_response([
                'success' => true,
                'message' => 'Account registered successfully.',
                'token' => $token,
                'user' => [
                    'id' => $userId,
                    'name' => $name,
                    'email' => $email,
                    'phone' => $phone,
                    'role' => $role,
                    'artisan' => $newArtisan
                ]
            ], 201);
        } catch (Throwable $e) {
            $pdo->rollBack();
            json_response(['success' => false, 'message' => 'Server error during registration.'], 500);
        }
    }

    public static function login(): void {
        $pdo = get_db();
        $body = get_json_body();

        $email = strtolower(trim($body['email'] ?? ''));
        $password = $body['password'] ?? '';

        if ($email === '' || $password === '') {
            json_response(['success' => false, 'message' => 'Email and password are required.'], 400);
        }

        $stmt = $pdo->prepare('SELECT * FROM users WHERE LOWER(email) = ? LIMIT 1');
        $stmt->execute([$email]);
        $user = $stmt->fetch();

        if (!$user) {
            json_response(['success' => false, 'message' => 'Invalid credentials. User not found.'], 401);
        }

        $stored = $user['password'] ?? '';
        $valid = password_verify($password, $stored) || $password === $stored;
        if (!$valid) {
            json_response(['success' => false, 'message' => 'Invalid email or password.'], 401);
        }

        $artisanProfile = null;
        if ($user['role'] === 'artisan') {
            $stmtArt = $pdo->prepare('SELECT * FROM artisans WHERE user_id = ? LIMIT 1');
            $stmtArt->execute([$user['id']]);
            $artisanProfile = $stmtArt->fetch() ?: null;
        }

        $token = jwt_encode([
            'id' => $user['id'],
            'name' => $user['name'],
            'email' => $user['email'],
            'role' => $user['role'],
            'artisanId' => $artisanProfile['id'] ?? null
        ]);

        json_response([
            'success' => true,
            'message' => "Welcome back, {$user['name']}!",
            'token' => $token,
            'user' => [
                'id' => $user['id'],
                'name' => $user['name'],
                'email' => $user['email'],
                'phone' => $user['phone'],
                'role' => $user['role'],
                'artisan' => $artisanProfile
            ]
        ]);
    }

    public static function me(): void {
        $authUser = authenticate();
        $pdo = get_db();

        $stmt = $pdo->prepare('SELECT id, name, email, phone, role FROM users WHERE id = ? LIMIT 1');
        $stmt->execute([$authUser['id']]);
        $user = $stmt->fetch();

        if (!$user) {
            json_response(['success' => false, 'message' => 'User not found.'], 404);
        }

        $artisanProfile = null;
        if ($user['role'] === 'artisan') {
            $stmtArt = $pdo->prepare('SELECT * FROM artisans WHERE user_id = ? LIMIT 1');
            $stmtArt->execute([$user['id']]);
            $artisanProfile = $stmtArt->fetch() ?: null;
        }

        $user['artisan'] = $artisanProfile;
        json_response(['success' => true, 'user' => $user]);
    }
}
