<?php
// ============================================================================
// Authentication & Role-Based Access Control (RBAC) Middleware
// ============================================================================

function authenticate(): array {
    $token = get_bearer_token();
    if (!$token) {
        json_response(['success' => false, 'message' => 'Authentication token required.'], 401);
    }

    $payload = jwt_decode($token);
    if (!$payload) {
        json_response(['success' => false, 'message' => 'Invalid or expired authentication token.'], 401);
    }

    return $payload;
}

function optional_auth(): ?array {
    $token = get_bearer_token();
    if (!$token) {
        return null;
    }
    return jwt_decode($token);
}

function authorize(array $user, array $allowedRoles): void {
    if (!in_array($user['role'] ?? '', $allowedRoles, true)) {
        json_response([
            'success' => false,
            'message' => 'Access denied. Insufficient permissions.'
        ], 403);
    }
}
