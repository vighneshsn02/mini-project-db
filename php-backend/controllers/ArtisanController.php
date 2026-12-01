<?php
// ============================================================================
// ArtisanController - Profiles, Workshop Coordinates & Craft Showcase
// ============================================================================

class ArtisanController {
    public static function index(): void {
        $pdo = get_db();
        $search = trim($_GET['search'] ?? '');
        $state = trim($_GET['state'] ?? '');
        $craftType = trim($_GET['craftType'] ?? '');
        $verifiedOnly = $_GET['verifiedOnly'] ?? 'true';

        $stmt = $pdo->query('SELECT * FROM artisans ORDER BY created_at DESC');
        $list = array_map(fn($a) => enrich_artisan($pdo, $a), $stmt->fetchAll());

        if ($verifiedOnly === 'true') {
            $list = array_values(array_filter($list, fn($a) => $a['verification_status'] === 'approved'));
        }

        if ($search !== '') {
            $q = mb_strtolower($search);
            $list = array_values(array_filter($list, function ($a) use ($q) {
                return str_contains(mb_strtolower($a['name']), $q)
                    || str_contains(mb_strtolower($a['craft_type']), $q)
                    || str_contains(mb_strtolower($a['location']), $q)
                    || str_contains(mb_strtolower($a['description'] ?? ''), $q);
            }));
        }

        if ($state !== '') {
            $st = mb_strtolower($state);
            $list = array_values(array_filter($list, fn($a) => mb_strtolower($a['state'] ?? '') === $st));
        }

        if ($craftType !== '') {
            $ct = mb_strtolower($craftType);
            $list = array_values(array_filter($list, fn($a) => str_contains(mb_strtolower($a['craft_type']), $ct)));
        }

        json_response([
            'success' => true,
            'total' => count($list),
            'artisans' => $list
        ]);
    }

    public static function show(string $id): void {
        $pdo = get_db();
        $stmt = $pdo->prepare('SELECT * FROM artisans WHERE id = ? LIMIT 1');
        $stmt->execute([$id]);
        $artisan = $stmt->fetch();

        if (!$artisan) {
            json_response(['success' => false, 'message' => 'Artisan profile not found.'], 404);
        }

        $enriched = enrich_artisan($pdo, $artisan);

        $stmtProd = $pdo->prepare('SELECT * FROM products WHERE artisan_id = ?');
        $stmtProd->execute([$id]);
        $products = array_map(fn($p) => enrich_product($pdo, $p), $stmtProd->fetchAll());

        $stmtStory = $pdo->prepare('SELECT * FROM craft_stories WHERE artisan_id = ? LIMIT 1');
        $stmtStory->execute([$id]);
        $craftStory = $stmtStory->fetch() ?: null;

        $enriched['products'] = $products;
        $enriched['craft_story'] = $craftStory;

        json_response(['success' => true, 'artisan' => $enriched]);
    }

    public static function update(string $id): void {
        $user = authenticate();
        authorize($user, ['artisan', 'admin']);
        $pdo = get_db();

        $stmt = $pdo->prepare('SELECT * FROM artisans WHERE id = ? LIMIT 1');
        $stmt->execute([$id]);
        $artisan = $stmt->fetch();

        if (!$artisan) {
            json_response(['success' => false, 'message' => 'Artisan not found.'], 404);
        }

        if ($user['role'] !== 'admin' && ($user['artisanId'] ?? '') !== $artisan['id']) {
            json_response(['success' => false, 'message' => 'Unauthorized: You can only edit your own artisan profile.'], 403);
        }

        $body = get_json_body();
        $name = trim($body['name'] ?? $artisan['name']);
        $profileImage = trim($body['profile_image'] ?? $artisan['profile_image']);
        $location = trim($body['location'] ?? $artisan['location']);
        $district = trim($body['district'] ?? $artisan['district']);
        $state = trim($body['state'] ?? $artisan['state']);
        $craftType = trim($body['craft_type'] ?? $artisan['craft_type']);
        $experience = isset($body['experience']) ? (int)$body['experience'] : (int)$artisan['experience'];
        $description = trim($body['description'] ?? $artisan['description']);
        $latitude = isset($body['latitude']) ? (float)$body['latitude'] : (float)$artisan['latitude'];
        $longitude = isset($body['longitude']) ? (float)$body['longitude'] : (float)$artisan['longitude'];

        $stmtUpd = $pdo->prepare(
            'UPDATE artisans SET name = ?, profile_image = ?, location = ?, district = ?, state = ?, craft_type = ?, experience = ?, description = ?, latitude = ?, longitude = ? WHERE id = ?'
        );
        $stmtUpd->execute([$name, $profileImage, $location, $district, $state, $craftType, $experience, $description, $latitude, $longitude, $id]);

        $stmtFetch = $pdo->prepare('SELECT * FROM artisans WHERE id = ?');
        $stmtFetch->execute([$id]);
        $updated = enrich_artisan($pdo, $stmtFetch->fetch());

        json_response([
            'success' => true,
            'message' => 'Artisan profile updated successfully.',
            'artisan' => $updated
        ]);
    }
}
