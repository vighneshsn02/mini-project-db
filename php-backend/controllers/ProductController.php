<?php
// ============================================================================
// ProductController - Search, Filter, Sort, Pagination & CRUD
// ============================================================================

class ProductController {
    public static function index(): void {
        $pdo = get_db();

        $search = trim($_GET['search'] ?? '');
        $category = trim($_GET['category'] ?? '');
        $minPrice = $_GET['minPrice'] ?? '';
        $maxPrice = $_GET['maxPrice'] ?? '';
        $rating = $_GET['rating'] ?? '';
        $craftType = trim($_GET['craftType'] ?? '');
        $location = trim($_GET['location'] ?? '');
        $artisanId = trim($_GET['artisanId'] ?? '');
        $sort = $_GET['sort'] ?? 'newest';
        $page = max(1, (int)($_GET['page'] ?? 1));
        $limit = max(1, (int)($_GET['limit'] ?? 12));

        $stmt = $pdo->query('SELECT * FROM products ORDER BY created_at DESC');
        $rows = $stmt->fetchAll();

        $items = array_map(fn($p) => enrich_product($pdo, $p), $rows);

        if ($search !== '') {
            $q = mb_strtolower($search);
            $items = array_values(array_filter($items, function ($item) use ($q) {
                return str_contains(mb_strtolower($item['name']), $q)
                    || str_contains(mb_strtolower($item['description']), $q)
                    || str_contains(mb_strtolower($item['material']), $q)
                    || str_contains(mb_strtolower($item['craft_type'] ?? ''), $q)
                    || str_contains(mb_strtolower($item['artisan_name'] ?? ''), $q)
                    || str_contains(mb_strtolower($item['artisan_location'] ?? ''), $q);
            }));
        }

        if ($category !== '' && $category !== 'all') {
            $catLower = mb_strtolower($category);
            $items = array_values(array_filter($items, fn($item) =>
                $item['category_id'] === $category || mb_strtolower($item['category_name']) === $catLower
            ));
        }

        if ($minPrice !== '') {
            $items = array_values(array_filter($items, fn($item) => $item['price'] >= (float)$minPrice));
        }
        if ($maxPrice !== '') {
            $items = array_values(array_filter($items, fn($item) => $item['price'] <= (float)$maxPrice));
        }
        if ($rating !== '') {
            $items = array_values(array_filter($items, fn($item) => $item['average_rating'] >= (float)$rating));
        }
        if ($craftType !== '') {
            $ct = mb_strtolower($craftType);
            $items = array_values(array_filter($items, fn($item) =>
                str_contains(mb_strtolower($item['craft_type'] ?? ''), $ct)
            ));
        }
        if ($location !== '') {
            $loc = mb_strtolower($location);
            $items = array_values(array_filter($items, fn($item) =>
                str_contains(mb_strtolower($item['artisan_location'] ?? ''), $loc)
            ));
        }
        if ($artisanId !== '') {
            $items = array_values(array_filter($items, fn($item) => $item['artisan_id'] === $artisanId));
        }

        usort($items, function ($a, $b) use ($sort) {
            return match ($sort) {
                'price_asc' => $a['price'] <=> $b['price'],
                'price_desc' => $b['price'] <=> $a['price'],
                'rating_desc' => $b['average_rating'] <=> $a['average_rating'],
                'name_asc' => strcmp($a['name'], $b['name']),
                default => strcmp($b['created_at'], $a['created_at']),
            };
        });

        $total = count($items);
        $offset = ($page - 1) * $limit;
        $paginated = array_slice($items, $offset, $limit);

        json_response([
            'success' => true,
            'total' => $total,
            'page' => $page,
            'totalPages' => max(1, (int)ceil($total / $limit)),
            'products' => $paginated
        ]);
    }

    public static function show(string $id): void {
        $pdo = get_db();
        $stmt = $pdo->prepare('SELECT * FROM products WHERE id = ? LIMIT 1');
        $stmt->execute([$id]);
        $product = $stmt->fetch();

        if (!$product) {
            json_response(['success' => false, 'message' => 'Product not found.'], 404);
        }

        $enriched = enrich_product($pdo, $product);

        $stmtArt = $pdo->prepare('SELECT * FROM artisans WHERE id = ? LIMIT 1');
        $stmtArt->execute([$product['artisan_id']]);
        $artisan = $stmtArt->fetch() ?: null;

        $stmtCat = $pdo->prepare('SELECT * FROM categories WHERE id = ? LIMIT 1');
        $stmtCat->execute([$product['category_id']]);
        $category = $stmtCat->fetch() ?: null;

        $stmtRev = $pdo->prepare(
            'SELECT r.*, u.name AS customer_name FROM reviews r
             LEFT JOIN users u ON r.customer_id = u.id
             WHERE r.product_id = ? ORDER BY r.created_at DESC'
        );
        $stmtRev->execute([$id]);
        $reviews = $stmtRev->fetchAll();

        $stmtStory = $pdo->prepare('SELECT * FROM craft_stories WHERE artisan_id = ? LIMIT 1');
        $stmtStory->execute([$product['artisan_id']]);
        $craftStory = $stmtStory->fetch() ?: null;

        $stmtRel = $pdo->prepare('SELECT * FROM products WHERE category_id = ? AND id != ? LIMIT 4');
        $stmtRel->execute([$product['category_id'], $id]);
        $related = array_map(fn($p) => enrich_product($pdo, $p), $stmtRel->fetchAll());

        $enriched['artisan'] = $artisan;
        $enriched['category'] = $category;
        $enriched['craft_story'] = $craftStory;
        $enriched['reviews'] = $reviews;
        $enriched['related_products'] = $related;

        json_response(['success' => true, 'product' => $enriched]);
    }

    public static function create(): void {
        $user = authenticate();
        authorize($user, ['artisan', 'admin']);
        $pdo = get_db();
        $body = get_json_body();

        $name = trim($body['name'] ?? '');
        $price = $body['price'] ?? null;
        $categoryId = trim($body['category_id'] ?? '');
        $material = trim($body['material'] ?? '');

        if ($name === '' || $price === null || $categoryId === '' || $material === '') {
            json_response(['success' => false, 'message' => 'Name, price, category, and material are required.'], 400);
        }

        $artisanId = $user['artisanId'] ?? null;
        if (!$artisanId) {
            json_response(['success' => false, 'message' => 'Active artisan profile required to list handmade products.'], 403);
        }

        $id = generate_uuid();
        $description = trim($body['description'] ?? '');
        $stock = (int)($body['stock'] ?? 10);
        $productionTime = trim($body['production_time'] ?? '3-5 days');
        $craftType = trim($body['craft_type'] ?? 'Handmade Craft');
        $imageUrl = trim($body['image_url'] ?? '') ?: '/images/products/bamboo-basket.jpg';

        $stmt = $pdo->prepare(
            'INSERT INTO products (id, artisan_id, category_id, name, description, price, material, stock, production_time, craft_type, image_url, is_active)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)'
        );
        $stmt->execute([$id, $artisanId, $categoryId, $name, $description, (float)$price, $material, $stock, $productionTime, $craftType, $imageUrl]);

        $stmtFetch = $pdo->prepare('SELECT * FROM products WHERE id = ?');
        $stmtFetch->execute([$id]);
        $created = enrich_product($pdo, $stmtFetch->fetch());

        json_response([
            'success' => true,
            'message' => 'Product listed successfully.',
            'product' => $created
        ], 201);
    }

    public static function update(string $id): void {
        $user = authenticate();
        authorize($user, ['artisan', 'admin']);
        $pdo = get_db();

        $stmt = $pdo->prepare('SELECT * FROM products WHERE id = ? LIMIT 1');
        $stmt->execute([$id]);
        $product = $stmt->fetch();

        if (!$product) {
            json_response(['success' => false, 'message' => 'Product not found.'], 404);
        }

        if ($user['role'] !== 'admin' && $product['artisan_id'] !== ($user['artisanId'] ?? '')) {
            json_response(['success' => false, 'message' => 'Unauthorized: You can only edit your own products.'], 403);
        }

        $body = get_json_body();
        $name = trim($body['name'] ?? $product['name']);
        $description = trim($body['description'] ?? $product['description']);
        $price = isset($body['price']) ? (float)$body['price'] : (float)$product['price'];
        $categoryId = trim($body['category_id'] ?? $product['category_id']);
        $material = trim($body['material'] ?? $product['material']);
        $stock = isset($body['stock']) ? (int)$body['stock'] : (int)$product['stock'];
        $productionTime = trim($body['production_time'] ?? $product['production_time']);
        $craftType = trim($body['craft_type'] ?? $product['craft_type']);
        $imageUrl = trim($body['image_url'] ?? $product['image_url']);

        $stmtUpd = $pdo->prepare(
            'UPDATE products SET name = ?, description = ?, price = ?, category_id = ?, material = ?, stock = ?, production_time = ?, craft_type = ?, image_url = ? WHERE id = ?'
        );
        $stmtUpd->execute([$name, $description, $price, $categoryId, $material, $stock, $productionTime, $craftType, $imageUrl, $id]);

        $stmtFetch = $pdo->prepare('SELECT * FROM products WHERE id = ?');
        $stmtFetch->execute([$id]);
        $updated = enrich_product($pdo, $stmtFetch->fetch());

        json_response([
            'success' => true,
            'message' => 'Product updated successfully.',
            'product' => $updated
        ]);
    }

    public static function delete(string $id): void {
        $user = authenticate();
        authorize($user, ['artisan', 'admin']);
        $pdo = get_db();

        $stmt = $pdo->prepare('SELECT * FROM products WHERE id = ? LIMIT 1');
        $stmt->execute([$id]);
        $product = $stmt->fetch();

        if (!$product) {
            json_response(['success' => false, 'message' => 'Product not found.'], 404);
        }

        if ($user['role'] !== 'admin' && $product['artisan_id'] !== ($user['artisanId'] ?? '')) {
            json_response(['success' => false, 'message' => 'Unauthorized: You can only delete your own products.'], 403);
        }

        $stmtDel = $pdo->prepare('DELETE FROM products WHERE id = ?');
        $stmtDel->execute([$id]);

        json_response(['success' => true, 'message' => 'Product removed successfully.']);
    }
}
