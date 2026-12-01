<?php
// ============================================================================
// StoryController - Craft Heritage Stories
// ============================================================================

class StoryController {
    private static function enrichStory(PDO $pdo, array $story): array {
        $stmtArt = $pdo->prepare('SELECT name, location, profile_image FROM artisans WHERE id = ?');
        $stmtArt->execute([$story['artisan_id']]);
        $artisan = $stmtArt->fetch();

        $story['artisan_name'] = $artisan['name'] ?? 'Master Artisan';
        $story['artisan_location'] = $artisan['location'] ?? 'India';
        $story['artisan_image'] = $artisan['profile_image'] ?? null;
        return $story;
    }

    public static function index(): void {
        $pdo = get_db();
        $stmt = $pdo->query('SELECT * FROM craft_stories ORDER BY created_at DESC');
        $stories = array_map(fn($s) => self::enrichStory($pdo, $s), $stmt->fetchAll());

        json_response([
            'success' => true,
            'total' => count($stories),
            'stories' => $stories
        ]);
    }

    public static function show(string $id): void {
        $pdo = get_db();
        $stmt = $pdo->prepare('SELECT * FROM craft_stories WHERE id = ? LIMIT 1');
        $stmt->execute([$id]);
        $story = $stmt->fetch();

        if (!$story) {
            json_response(['success' => false, 'message' => 'Craft heritage story not found.'], 404);
        }

        $enriched = self::enrichStory($pdo, $story);

        $stmtArt = $pdo->prepare('SELECT * FROM artisans WHERE id = ? LIMIT 1');
        $stmtArt->execute([$story['artisan_id']]);
        $artisan = $stmtArt->fetch() ?: null;

        $stmtProd = $pdo->prepare('SELECT * FROM products WHERE artisan_id = ?');
        $stmtProd->execute([$story['artisan_id']]);
        $featured = array_map(fn($p) => enrich_product($pdo, $p), $stmtProd->fetchAll());

        $enriched['artisan'] = $artisan;
        $enriched['featured_products'] = $featured;

        json_response(['success' => true, 'story' => $enriched]);
    }

    public static function create(): void {
        $user = authenticate();
        authorize($user, ['artisan', 'admin']);
        $pdo = get_db();
        $body = get_json_body();

        $title = trim($body['title'] ?? '');
        $craftName = trim($body['craft_name'] ?? '');
        $history = trim($body['history'] ?? '');

        if ($title === '' || $craftName === '' || $history === '') {
            json_response(['success' => false, 'message' => 'Title, craft name, and history are required.'], 400);
        }

        $artisanId = $user['artisanId'] ?? null;
        if (!$artisanId) {
            json_response(['success' => false, 'message' => 'Artisan profile required to publish craft stories.'], 403);
        }

        $id = generate_uuid();
        $stmt = $pdo->prepare(
            'INSERT INTO craft_stories (id, artisan_id, title, craft_name, region, history, materials_used, traditional_techniques, cultural_significance, manufacturing_process, image_url)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $id,
            $artisanId,
            $title,
            $craftName,
            trim($body['region'] ?? 'India'),
            $history,
            trim($body['materials_used'] ?? ''),
            trim($body['traditional_techniques'] ?? ''),
            trim($body['cultural_significance'] ?? ''),
            trim($body['manufacturing_process'] ?? ''),
            trim($body['image_url'] ?? '') ?: '/images/products/madhubani-painting.jpg'
        ]);

        $stmtFetch = $pdo->prepare('SELECT * FROM craft_stories WHERE id = ?');
        $stmtFetch->execute([$id]);

        json_response([
            'success' => true,
            'message' => 'Craft heritage story published successfully.',
            'story' => self::enrichStory($pdo, $stmtFetch->fetch())
        ], 201);
    }

    public static function update(string $id): void {
        $user = authenticate();
        authorize($user, ['artisan', 'admin']);
        $pdo = get_db();

        $stmt = $pdo->prepare('SELECT * FROM craft_stories WHERE id = ? LIMIT 1');
        $stmt->execute([$id]);
        $story = $stmt->fetch();

        if (!$story) {
            json_response(['success' => false, 'message' => 'Craft story not found.'], 404);
        }

        if ($user['role'] !== 'admin' && $story['artisan_id'] !== ($user['artisanId'] ?? '')) {
            json_response(['success' => false, 'message' => 'Unauthorized: You can only edit your own craft story.'], 403);
        }

        $body = get_json_body();
        $stmtUpd = $pdo->prepare(
            'UPDATE craft_stories SET title = ?, craft_name = ?, region = ?, history = ?, materials_used = ?, traditional_techniques = ?, cultural_significance = ?, manufacturing_process = ?, image_url = ? WHERE id = ?'
        );
        $stmtUpd->execute([
            trim($body['title'] ?? $story['title']),
            trim($body['craft_name'] ?? $story['craft_name']),
            trim($body['region'] ?? $story['region']),
            trim($body['history'] ?? $story['history']),
            trim($body['materials_used'] ?? $story['materials_used']),
            trim($body['traditional_techniques'] ?? $story['traditional_techniques']),
            trim($body['cultural_significance'] ?? $story['cultural_significance']),
            trim($body['manufacturing_process'] ?? $story['manufacturing_process']),
            trim($body['image_url'] ?? $story['image_url']),
            $id
        ]);

        $stmtFetch = $pdo->prepare('SELECT * FROM craft_stories WHERE id = ?');
        $stmtFetch->execute([$id]);

        json_response([
            'success' => true,
            'message' => 'Craft heritage story updated successfully.',
            'story' => self::enrichStory($pdo, $stmtFetch->fetch())
        ]);
    }
}
