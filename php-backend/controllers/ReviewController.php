<?php
// ============================================================================
// ReviewController - Product Ratings & Feedback
// ============================================================================

class ReviewController {
    public static function create(): void {
        $user = authenticate();
        $pdo = get_db();
        $body = get_json_body();

        $productId = trim($body['product_id'] ?? '');
        $rating = (int)($body['rating'] ?? 0);
        $comment = trim($body['comment'] ?? '');

        if ($productId === '' || $rating < 1 || $rating > 5) {
            json_response(['success' => false, 'message' => 'Product ID and rating (1-5) are required.'], 400);
        }

        $stmtProd = $pdo->prepare('SELECT id FROM products WHERE id = ? LIMIT 1');
        $stmtProd->execute([$productId]);
        if (!$stmtProd->fetch()) {
            json_response(['success' => false, 'message' => 'Product not found.'], 404);
        }

        $stmtCheck = $pdo->prepare('SELECT id FROM reviews WHERE customer_id = ? AND product_id = ? LIMIT 1');
        $stmtCheck->execute([$user['id'], $productId]);
        $existing = $stmtCheck->fetch();

        if ($existing) {
            $reviewId = $existing['id'];
            $stmtUpd = $pdo->prepare('UPDATE reviews SET rating = ?, comment = ? WHERE id = ?');
            $stmtUpd->execute([$rating, $comment, $reviewId]);
        } else {
            $reviewId = generate_uuid();
            $stmtIns = $pdo->prepare('INSERT INTO reviews (id, customer_id, product_id, rating, comment) VALUES (?, ?, ?, ?, ?)');
            $stmtIns->execute([$reviewId, $user['id'], $productId, $rating, $comment]);
        }

        $stmtFetch = $pdo->prepare(
            'SELECT r.*, u.name AS customer_name FROM reviews r LEFT JOIN users u ON r.customer_id = u.id WHERE r.id = ?'
        );
        $stmtFetch->execute([$reviewId]);
        $review = $stmtFetch->fetch();
        $review['rating'] = (int)$review['rating'];

        json_response([
            'success' => true,
            'message' => 'Review submitted successfully. Thank you for supporting our artisans!',
            'review' => $review
        ], 201);
    }

    public static function byProduct(string $productId): void {
        $pdo = get_db();
        $stmt = $pdo->prepare(
            'SELECT r.*, u.name AS customer_name FROM reviews r
             LEFT JOIN users u ON r.customer_id = u.id
             WHERE r.product_id = ? ORDER BY r.created_at DESC'
        );
        $stmt->execute([$productId]);
        $reviews = $stmt->fetchAll();

        $total = count($reviews);
        $sum = 0;
        foreach ($reviews as &$r) {
            $r['rating'] = (int)$r['rating'];
            $sum += $r['rating'];
        }
        $avg = $total > 0 ? round($sum / $total, 1) : 5.0;

        json_response([
            'success' => true,
            'total' => $total,
            'average_rating' => $avg,
            'reviews' => $reviews
        ]);
    }
}
