<?php
// ============================================================================
// CategoryController - Cultural Handicraft Classifications
// ============================================================================

class CategoryController {
    public static function index(): void {
        $pdo = get_db();
        $stmt = $pdo->query(
            'SELECT c.*, COUNT(p.id) AS product_count
             FROM categories c
             LEFT JOIN products p ON p.category_id = c.id
             GROUP BY c.id
             ORDER BY c.name ASC'
        );
        $categories = $stmt->fetchAll();
        foreach ($categories as &$cat) {
            $cat['product_count'] = (int)$cat['product_count'];
        }

        json_response([
            'success' => true,
            'categories' => $categories
        ]);
    }

    public static function create(): void {
        $user = authenticate();
        authorize($user, ['admin']);
        $pdo = get_db();
        $body = get_json_body();

        $name = trim($body['name'] ?? '');
        if ($name === '') {
            json_response(['success' => false, 'message' => 'Category name is required.'], 400);
        }

        $id = generate_uuid();
        $description = trim($body['description'] ?? '');
        $image = trim($body['image'] ?? '') ?: '/images/products/bamboo-basket.jpg';

        $stmt = $pdo->prepare('INSERT INTO categories (id, name, description, image) VALUES (?, ?, ?, ?)');
        $stmt->execute([$id, $name, $description, $image]);

        $stmtFetch = $pdo->prepare('SELECT * FROM categories WHERE id = ?');
        $stmtFetch->execute([$id]);

        json_response([
            'success' => true,
            'message' => 'Category created successfully.',
            'category' => $stmtFetch->fetch()
        ], 201);
    }
}
