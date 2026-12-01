<?php
// ============================================================================
// Common Response, UUID & Enrichment Helpers
// ============================================================================

function json_response(array $data, int $status = 200): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function get_json_body(): array {
    $raw = file_get_contents('php://input');
    if (!$raw) {
        return [];
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function generate_uuid(): string {
    $data = random_bytes(16);
    $data[6] = chr((ord($data[6]) & 0x0f) | 0x40);
    $data[8] = chr((ord($data[8]) & 0x3f) | 0x80);
    return vsprintf('%s%s-%s-%s-%s-%s%s%s', str_split(bin2hex($data), 4));
}

function enrich_product(PDO $pdo, array $product): array {
    $stmtArt = $pdo->prepare('SELECT name, location, profile_image FROM artisans WHERE id = ?');
    $stmtArt->execute([$product['artisan_id']]);
    $artisan = $stmtArt->fetch();

    $stmtCat = $pdo->prepare('SELECT name FROM categories WHERE id = ?');
    $stmtCat->execute([$product['category_id']]);
    $category = $stmtCat->fetch();

    $stmtRev = $pdo->prepare('SELECT COUNT(*) AS cnt, AVG(rating) AS avg_rating FROM reviews WHERE product_id = ?');
    $stmtRev->execute([$product['id']]);
    $rev = $stmtRev->fetch();

    $reviewCount = (int)($rev['cnt'] ?? 0);
    $avgRating = $reviewCount > 0 ? round((float)$rev['avg_rating'], 1) : 5.0;

    $product['price'] = (float)$product['price'];
    $product['stock'] = (int)$product['stock'];
    $product['is_active'] = (bool)$product['is_active'];
    $product['artisan_name'] = $artisan['name'] ?? 'Master Artisan';
    $product['artisan_location'] = $artisan['location'] ?? 'India';
    $product['artisan_image'] = $artisan['profile_image'] ?? null;
    $product['category_name'] = $category['name'] ?? 'Handicraft';
    $product['average_rating'] = $avgRating;
    $product['review_count'] = $reviewCount;

    return $product;
}

function enrich_artisan(PDO $pdo, array $artisan): array {
    $stmtProd = $pdo->prepare('SELECT id FROM products WHERE artisan_id = ?');
    $stmtProd->execute([$artisan['id']]);
    $productIds = $stmtProd->fetchAll(PDO::FETCH_COLUMN);

    $reviewCount = 0;
    $avgRating = 4.9;
    if (count($productIds) > 0) {
        $placeholders = implode(',', array_fill(0, count($productIds), '?'));
        $stmtRev = $pdo->prepare("SELECT COUNT(*) AS cnt, AVG(rating) AS avg_rating FROM reviews WHERE product_id IN ({$placeholders})");
        $stmtRev->execute($productIds);
        $rev = $stmtRev->fetch();
        $reviewCount = (int)($rev['cnt'] ?? 0);
        if ($reviewCount > 0) {
            $avgRating = round((float)$rev['avg_rating'], 1);
        }
    }

    $stmtStory = $pdo->prepare('SELECT id FROM craft_stories WHERE artisan_id = ? LIMIT 1');
    $stmtStory->execute([$artisan['id']]);
    $hasStory = (bool)$stmtStory->fetch();

    $artisan['experience'] = (int)$artisan['experience'];
    $artisan['latitude'] = (float)$artisan['latitude'];
    $artisan['longitude'] = (float)$artisan['longitude'];
    $artisan['product_count'] = count($productIds);
    $artisan['average_rating'] = $avgRating;
    $artisan['review_count'] = $reviewCount;
    $artisan['has_story'] = $hasStory;

    return $artisan;
}
