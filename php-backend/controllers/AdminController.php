<?php
// ============================================================================
// AdminController - Governance, Analytics, KYC Approvals & Moderation
// ============================================================================

class AdminController {
    public static function stats(): void {
        $user = authenticate();
        authorize($user, ['admin']);
        $pdo = get_db();

        $totalUsers = (int)$pdo->query('SELECT COUNT(*) FROM users')->fetchColumn();
        $totalArtisans = (int)$pdo->query('SELECT COUNT(*) FROM artisans')->fetchColumn();
        $totalProducts = (int)$pdo->query('SELECT COUNT(*) FROM products')->fetchColumn();
        $totalOrders = (int)$pdo->query('SELECT COUNT(*) FROM orders')->fetchColumn();
        $pendingArtisans = (int)$pdo->query("SELECT COUNT(*) FROM artisans WHERE verification_status = 'pending'")->fetchColumn();
        $totalRevenue = (float)$pdo->query('SELECT COALESCE(SUM(total_amount), 0) FROM orders')->fetchColumn();

        $recentOrders = $pdo->query('SELECT * FROM orders ORDER BY created_at DESC LIMIT 5')->fetchAll();
        foreach ($recentOrders as &$o) {
            $o['total_amount'] = (float)$o['total_amount'];
        }
        $recentUsers = $pdo->query('SELECT id, name, email, phone, role, created_at FROM users ORDER BY created_at DESC LIMIT 5')->fetchAll();

        json_response([
            'success' => true,
            'stats' => [
                'totalUsers' => $totalUsers,
                'totalArtisans' => $totalArtisans,
                'totalProducts' => $totalProducts,
                'totalOrders' => $totalOrders,
                'pendingArtisans' => $pendingArtisans,
                'totalRevenue' => $totalRevenue,
                'recentOrders' => $recentOrders,
                'recentUsers' => $recentUsers
            ]
        ]);
    }

    public static function users(): void {
        $user = authenticate();
        authorize($user, ['admin']);
        $pdo = get_db();

        $users = $pdo->query('SELECT id, name, email, phone, role, created_at FROM users ORDER BY created_at DESC')->fetchAll();

        json_response([
            'success' => true,
            'total' => count($users),
            'users' => $users
        ]);
    }

    public static function artisans(): void {
        $user = authenticate();
        authorize($user, ['admin']);
        $pdo = get_db();

        $stmt = $pdo->query(
            'SELECT a.*, COUNT(p.id) AS product_count
             FROM artisans a
             LEFT JOIN products p ON p.artisan_id = a.id
             GROUP BY a.id
             ORDER BY a.created_at DESC'
        );
        $artisans = $stmt->fetchAll();
        foreach ($artisans as &$a) {
            $a['experience'] = (int)$a['experience'];
            $a['latitude'] = (float)$a['latitude'];
            $a['longitude'] = (float)$a['longitude'];
            $a['product_count'] = (int)$a['product_count'];
        }

        json_response([
            'success' => true,
            'total' => count($artisans),
            'artisans' => $artisans
        ]);
    }

    public static function approveArtisan(string $id): void {
        $user = authenticate();
        authorize($user, ['admin']);
        $pdo = get_db();

        $stmt = $pdo->prepare('SELECT * FROM artisans WHERE id = ? LIMIT 1');
        $stmt->execute([$id]);
        $artisan = $stmt->fetch();

        if (!$artisan) {
            json_response(['success' => false, 'message' => 'Artisan profile not found.'], 404);
        }

        $stmtUpd = $pdo->prepare("UPDATE artisans SET verification_status = 'approved' WHERE id = ?");
        $stmtUpd->execute([$id]);

        $stmtFetch = $pdo->prepare('SELECT * FROM artisans WHERE id = ?');
        $stmtFetch->execute([$id]);
        $updated = $stmtFetch->fetch();

        json_response([
            'success' => true,
            'message' => "Artisan {$updated['name']} has been verified & approved.",
            'artisan' => $updated
        ]);
    }

    public static function rejectArtisan(string $id): void {
        $user = authenticate();
        authorize($user, ['admin']);
        $pdo = get_db();

        $stmt = $pdo->prepare('SELECT * FROM artisans WHERE id = ? LIMIT 1');
        $stmt->execute([$id]);
        $artisan = $stmt->fetch();

        if (!$artisan) {
            json_response(['success' => false, 'message' => 'Artisan profile not found.'], 404);
        }

        $stmtUpd = $pdo->prepare("UPDATE artisans SET verification_status = 'rejected' WHERE id = ?");
        $stmtUpd->execute([$id]);

        $stmtFetch = $pdo->prepare('SELECT * FROM artisans WHERE id = ?');
        $stmtFetch->execute([$id]);
        $updated = $stmtFetch->fetch();

        json_response([
            'success' => true,
            'message' => "Artisan application for {$updated['name']} rejected.",
            'artisan' => $updated
        ]);
    }

    public static function deleteProduct(string $id): void {
        $user = authenticate();
        authorize($user, ['admin']);
        $pdo = get_db();

        $stmt = $pdo->prepare('SELECT id FROM products WHERE id = ? LIMIT 1');
        $stmt->execute([$id]);
        if (!$stmt->fetch()) {
            json_response(['success' => false, 'message' => 'Product not found.'], 404);
        }

        $stmtDel = $pdo->prepare('DELETE FROM products WHERE id = ?');
        $stmtDel->execute([$id]);

        json_response(['success' => true, 'message' => 'Product removed by admin moderation.']);
    }
}
