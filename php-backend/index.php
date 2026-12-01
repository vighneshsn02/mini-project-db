<?php
// ============================================================================
// Local Artisan Handicraft & Market - PHP 8 + MySQL (phpMyAdmin) API Router
// ============================================================================

require_once __DIR__ . '/config/cors.php';
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/helpers/jwt.php';
require_once __DIR__ . '/helpers/response.php';
require_once __DIR__ . '/middleware/auth.php';

require_once __DIR__ . '/controllers/AuthController.php';
require_once __DIR__ . '/controllers/ProductController.php';
require_once __DIR__ . '/controllers/ArtisanController.php';
require_once __DIR__ . '/controllers/CategoryController.php';
require_once __DIR__ . '/controllers/StoryController.php';
require_once __DIR__ . '/controllers/OrderController.php';
require_once __DIR__ . '/controllers/ReviewController.php';
require_once __DIR__ . '/controllers/WishlistController.php';
require_once __DIR__ . '/controllers/AdminController.php';
require_once __DIR__ . '/controllers/AiController.php';

handle_cors();

$method = $_SERVER['REQUEST_METHOD'];
$uriPath = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?: '/';

// Normalize path so it works both on `php -S localhost:8000` and Apache subdirectories
$apiPos = strpos($uriPath, '/api');
$path = $apiPos !== false ? substr($uriPath, $apiPos) : $uriPath;
$path = rtrim($path, '/') ?: '/';

try {
    // Health & Root
    if ($method === 'GET' && ($path === '/api' || $path === '/')) {
        json_response([
            'message' => 'Local Artisan Handicraft & Market PHP API is online',
            'version' => '1.0.0',
            'backend' => 'PHP ' . PHP_VERSION . ' + MySQL (phpMyAdmin)'
        ]);
    }

    if ($method === 'GET' && $path === '/api/health') {
        $pdo = get_db();
        json_response([
            'status' => 'healthy',
            'timestamp' => gmdate('c'),
            'database' => ['mode' => 'mysql-phpmyadmin', 'connected' => true],
            'counts' => [
                'users' => (int)$pdo->query('SELECT COUNT(*) FROM users')->fetchColumn(),
                'admins' => (int)$pdo->query('SELECT COUNT(*) FROM admins')->fetchColumn(),
                'artisans' => (int)$pdo->query('SELECT COUNT(*) FROM artisans')->fetchColumn(),
                'categories' => (int)$pdo->query('SELECT COUNT(*) FROM categories')->fetchColumn(),
                'products' => (int)$pdo->query('SELECT COUNT(*) FROM products')->fetchColumn(),
                'stories' => (int)$pdo->query('SELECT COUNT(*) FROM craft_stories')->fetchColumn(),
                'orders' => (int)$pdo->query('SELECT COUNT(*) FROM orders')->fetchColumn(),
                'reviews' => (int)$pdo->query('SELECT COUNT(*) FROM reviews')->fetchColumn(),
                'wishlist' => (int)$pdo->query('SELECT COUNT(*) FROM wishlist')->fetchColumn()
            ]
        ]);
    }

    // Auth Routes
    if ($method === 'POST' && $path === '/api/auth/register') { AuthController::register(); }
    if ($method === 'POST' && $path === '/api/auth/login') { AuthController::login(); }
    if ($method === 'GET' && $path === '/api/auth/me') { AuthController::me(); }

    // Product Routes
    if ($method === 'GET' && $path === '/api/products') { ProductController::index(); }
    if ($method === 'POST' && $path === '/api/products') { ProductController::create(); }
    if (preg_match('#^/api/products/([^/]+)$#', $path, $m)) {
        if ($method === 'GET') { ProductController::show($m[1]); }
        if ($method === 'PUT') { ProductController::update($m[1]); }
        if ($method === 'DELETE') { ProductController::delete($m[1]); }
    }

    // Artisan Routes
    if ($method === 'GET' && $path === '/api/artisans') { ArtisanController::index(); }
    if (preg_match('#^/api/artisans/([^/]+)$#', $path, $m)) {
        if ($method === 'GET') { ArtisanController::show($m[1]); }
        if ($method === 'PUT') { ArtisanController::update($m[1]); }
    }

    // Category Routes
    if ($method === 'GET' && $path === '/api/categories') { CategoryController::index(); }
    if ($method === 'POST' && $path === '/api/categories') { CategoryController::create(); }

    // Craft Story Routes
    if ($method === 'GET' && $path === '/api/stories') { StoryController::index(); }
    if ($method === 'POST' && $path === '/api/stories') { StoryController::create(); }
    if (preg_match('#^/api/stories/([^/]+)$#', $path, $m)) {
        if ($method === 'GET') { StoryController::show($m[1]); }
        if ($method === 'PUT') { StoryController::update($m[1]); }
    }

    // Order Routes
    if ($method === 'GET' && $path === '/api/orders') { OrderController::index(); }
    if ($method === 'POST' && $path === '/api/orders') { OrderController::create(); }
    if ($method === 'PUT' && preg_match('#^/api/orders/([^/]+)/status$#', $path, $m)) {
        OrderController::updateStatus($m[1]);
    }
    if ($method === 'GET' && preg_match('#^/api/orders/([^/]+)$#', $path, $m)) {
        OrderController::show($m[1]);
    }

    // Review Routes
    if ($method === 'POST' && $path === '/api/reviews') { ReviewController::create(); }
    if ($method === 'GET' && preg_match('#^/api/reviews/product/([^/]+)$#', $path, $m)) {
        ReviewController::byProduct($m[1]);
    }

    // Wishlist Routes
    if ($method === 'GET' && $path === '/api/wishlist') { WishlistController::index(); }
    if ($method === 'POST' && $path === '/api/wishlist') { WishlistController::add(); }
    if ($method === 'DELETE' && preg_match('#^/api/wishlist/([^/]+)$#', $path, $m)) {
        WishlistController::remove($m[1]);
    }

    // Admin Routes
    if ($method === 'GET' && $path === '/api/admin/stats') { AdminController::stats(); }
    if ($method === 'GET' && $path === '/api/admin/users') { AdminController::users(); }
    if ($method === 'GET' && $path === '/api/admin/artisans') { AdminController::artisans(); }
    if ($method === 'PUT' && preg_match('#^/api/admin/artisans/([^/]+)/approve$#', $path, $m)) {
        AdminController::approveArtisan($m[1]);
    }
    if ($method === 'PUT' && preg_match('#^/api/admin/artisans/([^/]+)/reject$#', $path, $m)) {
        AdminController::rejectArtisan($m[1]);
    }
    if ($method === 'DELETE' && preg_match('#^/api/admin/products/([^/]+)$#', $path, $m)) {
        AdminController::deleteProduct($m[1]);
    }

    // AI & Cultural Provenance Routes
    if ($method === 'GET' && $path === '/api/ai/recommendations') { AiController::recommendations(); }
    if ($method === 'GET' && preg_match('#^/api/ai/explain/([^/]+)$#', $path, $m)) {
        AiController::explain($m[1]);
    }
    if ($method === 'POST' && $path === '/api/ai/craft-advisor') { AiController::craftAdvisor(); }

    json_response([
        'success' => false,
        'message' => "API Route {$path} not found"
    ], 404);
} catch (Throwable $e) {
    json_response([
        'success' => false,
        'message' => 'Internal Server Error: ' . $e->getMessage()
    ], 500);
}
