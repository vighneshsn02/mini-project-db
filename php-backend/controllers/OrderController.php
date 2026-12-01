<?php
// ============================================================================
// OrderController - Cart Checkout & 6-Stage Order Lifecycle
// ============================================================================

class OrderController {
    private const VALID_STATUSES = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

    private static function hydrateOrder(PDO $pdo, array $order): array {
        $stmtUser = $pdo->prepare('SELECT name, email FROM users WHERE id = ? LIMIT 1');
        $stmtUser->execute([$order['customer_id']]);
        $customer = $stmtUser->fetch();

        $stmtItems = $pdo->prepare('SELECT * FROM order_items WHERE order_id = ?');
        $stmtItems->execute([$order['id']]);
        $items = $stmtItems->fetchAll();
        foreach ($items as &$item) {
            $item['quantity'] = (int)$item['quantity'];
            $item['price'] = (float)$item['price'];
        }

        $order['total_amount'] = (float)$order['total_amount'];
        $decodedAddr = json_decode($order['address'], true);
        $order['address'] = is_array($decodedAddr) ? $decodedAddr : $order['address'];
        $order['customer_name'] = $customer['name'] ?? 'Customer';
        $order['customer_email'] = $customer['email'] ?? '';
        $order['items'] = $items;

        return $order;
    }

    public static function create(): void {
        $user = authenticate();
        $pdo = get_db();
        $body = get_json_body();

        $items = $body['items'] ?? [];
        $address = $body['address'] ?? null;
        $paymentMethod = trim($body['payment_method'] ?? 'Cash on Delivery');

        if (!is_array($items) || count($items) === 0) {
            json_response(['success' => false, 'message' => 'Order must contain at least one item.'], 400);
        }

        if (!is_array($address) || empty($address['street']) || empty($address['city']) || empty($address['phone'])) {
            json_response(['success' => false, 'message' => 'Complete shipping address (street, city, phone) is required.'], 400);
        }

        $pdo->beginTransaction();
        try {
            $calculatedTotal = 0.0;
            $validatedItems = [];

            foreach ($items as $item) {
                $pid = $item['product_id'] ?? ($item['id'] ?? '');
                $stmtProd = $pdo->prepare('SELECT * FROM products WHERE id = ? LIMIT 1');
                $stmtProd->execute([$pid]);
                $product = $stmtProd->fetch();

                if (!$product) {
                    $pdo->rollBack();
                    json_response(['success' => false, 'message' => "Product with ID {$pid} no longer exists."], 404);
                }

                $qty = max(1, (int)($item['quantity'] ?? 1));
                $price = (float)$product['price'];
                $calculatedTotal += $price * $qty;

                $newStock = max(0, (int)$product['stock'] - $qty);
                $stmtUpdStock = $pdo->prepare('UPDATE products SET stock = ? WHERE id = ?');
                $stmtUpdStock->execute([$newStock, $product['id']]);

                $validatedItems[] = [
                    'id' => generate_uuid(),
                    'product_id' => $product['id'],
                    'artisan_id' => $product['artisan_id'],
                    'name' => $product['name'],
                    'quantity' => $qty,
                    'price' => $price,
                    'image_url' => $product['image_url']
                ];
            }

            $orderId = generate_uuid();
            $paymentStatus = str_contains(strtolower($paymentMethod), 'upi') ? 'paid' : 'pending';

            $stmtOrder = $pdo->prepare(
                'INSERT INTO orders (id, customer_id, total_amount, address, status, payment_method, payment_status)
                 VALUES (?, ?, ?, ?, ?, ?, ?)'
            );
            $stmtOrder->execute([
                $orderId,
                $user['id'],
                $calculatedTotal,
                json_encode($address, JSON_UNESCAPED_UNICODE),
                'confirmed',
                $paymentMethod,
                $paymentStatus
            ]);

            $stmtItem = $pdo->prepare(
                'INSERT INTO order_items (id, order_id, product_id, artisan_id, name, quantity, price, image_url)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
            );
            foreach ($validatedItems as $vi) {
                $stmtItem->execute([
                    $vi['id'], $orderId, $vi['product_id'], $vi['artisan_id'],
                    $vi['name'], $vi['quantity'], $vi['price'], $vi['image_url']
                ]);
            }

            $pdo->commit();

            $stmtFetch = $pdo->prepare('SELECT * FROM orders WHERE id = ?');
            $stmtFetch->execute([$orderId]);
            $order = self::hydrateOrder($pdo, $stmtFetch->fetch());

            json_response([
                'success' => true,
                'message' => 'Order placed successfully! The artisan has been notified.',
                'order' => $order
            ], 201);
        } catch (Throwable $e) {
            if ($pdo->inTransaction()) {
                $pdo->rollBack();
            }
            json_response(['success' => false, 'message' => 'Server error processing order.'], 500);
        }
    }

    public static function index(): void {
        $user = authenticate();
        $pdo = get_db();

        if ($user['role'] === 'admin') {
            $stmt = $pdo->query('SELECT * FROM orders ORDER BY created_at DESC');
            $orders = array_map(fn($o) => self::hydrateOrder($pdo, $o), $stmt->fetchAll());
        } elseif ($user['role'] === 'artisan') {
            $artisanId = $user['artisanId'] ?? '';
            $stmt = $pdo->prepare(
                'SELECT DISTINCT o.* FROM orders o
                 INNER JOIN order_items oi ON oi.order_id = o.id
                 WHERE oi.artisan_id = ?
                 ORDER BY o.created_at DESC'
            );
            $stmt->execute([$artisanId]);
            $orders = array_map(fn($o) => self::hydrateOrder($pdo, $o), $stmt->fetchAll());
        } else {
            $stmt = $pdo->prepare('SELECT * FROM orders WHERE customer_id = ? ORDER BY created_at DESC');
            $stmt->execute([$user['id']]);
            $orders = array_map(fn($o) => self::hydrateOrder($pdo, $o), $stmt->fetchAll());
        }

        json_response([
            'success' => true,
            'total' => count($orders),
            'orders' => $orders
        ]);
    }

    public static function show(string $id): void {
        $user = authenticate();
        $pdo = get_db();

        $stmt = $pdo->prepare('SELECT * FROM orders WHERE id = ? LIMIT 1');
        $stmt->execute([$id]);
        $row = $stmt->fetch();

        if (!$row) {
            json_response(['success' => false, 'message' => 'Order not found.'], 404);
        }

        $order = self::hydrateOrder($pdo, $row);
        $isOwner = $order['customer_id'] === $user['id'];
        $isAdmin = $user['role'] === 'admin';
        $isOrderArtisan = false;
        if ($user['role'] === 'artisan') {
            foreach ($order['items'] as $item) {
                if (($item['artisan_id'] ?? '') === ($user['artisanId'] ?? '')) {
                    $isOrderArtisan = true;
                    break;
                }
            }
        }

        if (!$isOwner && !$isOrderArtisan && !$isAdmin) {
            json_response(['success' => false, 'message' => 'Access denied to this order.'], 403);
        }

        json_response(['success' => true, 'order' => $order]);
    }

    public static function updateStatus(string $id): void {
        $user = authenticate();
        authorize($user, ['artisan', 'admin']);
        $pdo = get_db();
        $body = get_json_body();

        $status = $body['status'] ?? '';
        if (!in_array($status, self::VALID_STATUSES, true)) {
            json_response(['success' => false, 'message' => 'Invalid order status.'], 400);
        }

        $stmt = $pdo->prepare('SELECT * FROM orders WHERE id = ? LIMIT 1');
        $stmt->execute([$id]);
        $row = $stmt->fetch();

        if (!$row) {
            json_response(['success' => false, 'message' => 'Order not found.'], 404);
        }

        $paymentStatus = $status === 'delivered' ? 'paid' : $row['payment_status'];
        $stmtUpd = $pdo->prepare('UPDATE orders SET status = ?, payment_status = ? WHERE id = ?');
        $stmtUpd->execute([$status, $paymentStatus, $id]);

        $stmtFetch = $pdo->prepare('SELECT * FROM orders WHERE id = ?');
        $stmtFetch->execute([$id]);

        json_response([
            'success' => true,
            'message' => "Order status updated to {$status}.",
            'order' => self::hydrateOrder($pdo, $stmtFetch->fetch())
        ]);
    }
}
