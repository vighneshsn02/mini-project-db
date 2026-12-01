<?php
// ============================================================================
// WishlistController - Saved Artifacts per Customer
// ============================================================================

class WishlistController {
    public static function index(): void {
        $user = authenticate();
        $pdo = get_db();

        $stmt = $pdo->prepare(
            'SELECT p.* FROM products p
             INNER JOIN wishlist w ON w.product_id = p.id
             WHERE w.customer_id = ?
             ORDER BY w.created_at DESC'
        );
        $stmt->execute([$user['id']]);
        $products = array_map(fn($p) => enrich_product($pdo, $p), $stmt->fetchAll());

        json_response([
            'success' => true,
            'total' => count($products),
            'wishlist' => $products
        ]);
    }

    public static function add(): void {
        $user = authenticate();
        $pdo = get_db();
        $body = get_json_body();

        $productId = trim($body['productId'] ?? '');
        if ($productId === '') {
            json_response(['success' => false, 'message' => 'Product ID is required.'], 400);
        }

        $stmtCheck = $pdo->prepare('SELECT id FROM wishlist WHERE customer_id = ? AND product_id = ? LIMIT 1');
        $stmtCheck->execute([$user['id'], $productId]);
        if (!$stmtCheck->fetch()) {
            $stmtIns = $pdo->prepare('INSERT INTO wishlist (id, customer_id, product_id) VALUES (?, ?, ?)');
            $stmtIns->execute([generate_uuid(), $user['id'], $productId]);
        }

        json_response([
            'success' => true,
            'message' => 'Product added to wishlist.'
        ], 201);
    }

    public static function remove(string $productId): void {
        $user = authenticate();
        $pdo = get_db();

        $stmtDel = $pdo->prepare('DELETE FROM wishlist WHERE customer_id = ? AND product_id = ?');
        $stmtDel->execute([$user['id'], $productId]);

        json_response([
            'success' => true,
            'message' => 'Product removed from wishlist.'
        ]);
    }
}
