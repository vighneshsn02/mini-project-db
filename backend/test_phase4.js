// ============================================================================
// Phase 4 Automated Commerce API Test Suite
// Verifies Orders, Status transitions, Reviews, and Wishlist endpoints
// ============================================================================

const BASE_URL = 'http://localhost:5000/api';

async function runTests() {
  console.log('🧪 Starting Phase 4 Commerce API Automated Tests...\n');
  let passed = 0;
  let failed = 0;

  const assert = (condition, testName, extra = '') => {
    if (condition) {
      console.log(`  ✅ PASS: ${testName} ${extra}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${testName} ${extra}`);
      failed++;
    }
  };

  try {
    // 1. Login as Customer (Aditi Rao)
    const loginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'aditi.rao@gmail.com', password: 'Password123!' })
    });
    const loginData = await loginRes.json();
    const token = loginData.token;
    assert(loginRes.status === 200 && token, 'Login Customer (Aditi Rao)');

    // 2. Add to Wishlist
    const wishRes = await fetch(`${BASE_URL}/wishlist`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ productId: '50000000-0000-0000-0000-000000000004' })
    });
    const wishData = await wishRes.json();
    assert(wishRes.status === 201 && wishData.success, 'POST /api/wishlist (Add to Wishlist)');

    // 3. Get Wishlist
    const getWishRes = await fetch(`${BASE_URL}/wishlist`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const getWishData = await getWishRes.json();
    assert(getWishRes.status === 200 && getWishData.wishlist.length >= 1, 'GET /api/wishlist', `(Items: ${getWishData.wishlist?.length})`);

    // 4. Place Simulated Order
    const orderPayload = {
      items: [
        { product_id: '50000000-0000-0000-0000-000000000001', quantity: 2 },
        { product_id: '50000000-0000-0000-0000-000000000002', quantity: 1 }
      ],
      address: {
        street: '124, 4th Cross, Malleshwaram',
        city: 'Bengaluru',
        state: 'Karnataka',
        postal_code: '560003',
        phone: '+91 9820011101'
      },
      payment_method: 'Cash on Delivery'
    };

    const orderRes = await fetch(`${BASE_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(orderPayload)
    });
    const orderData = await orderRes.json();
    const createdOrderId = orderData.order?.id;
    assert(orderRes.status === 201 && createdOrderId && orderData.order.total_amount === 2550, 'POST /api/orders (Place Order)', `(Total: ₹${orderData.order?.total_amount})`);

    // 5. Get Customer Orders
    const listOrdersRes = await fetch(`${BASE_URL}/orders`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const listOrdersData = await listOrdersRes.json();
    assert(listOrdersRes.status === 200 && listOrdersData.orders.some(o => o.id === createdOrderId), 'GET /api/orders (Customer Order History)');

    // 6. Get Order Details by ID
    const getOrderRes = await fetch(`${BASE_URL}/orders/${createdOrderId}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const getOrderData = await getOrderRes.json();
    assert(getOrderRes.status === 200 && getOrderData.order.items.length === 2, 'GET /api/orders/:id (Itemized Receipt)');

    // 7. Login as Admin to Update Order Status
    const adminLoginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@artisanmarket.org', password: 'Password123!' })
    });
    const adminLoginData = await adminLoginRes.json();
    const adminToken = adminLoginData.token;

    // Transition status to 'shipped'
    const statusRes = await fetch(`${BASE_URL}/orders/${createdOrderId}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken}`
      },
      body: JSON.stringify({ status: 'shipped' })
    });
    const statusData = await statusRes.json();
    assert(statusRes.status === 200 && statusData.order.status === 'shipped', 'PUT /api/orders/:id/status (Lifecycle: confirmed -> shipped)');

    // 8. Submit Customer Review
    const revPayload = {
      product_id: '50000000-0000-0000-0000-000000000001',
      rating: 5,
      comment: 'Arrived promptly in eco-packaging! Outstanding finish.'
    };
    const revRes = await fetch(`${BASE_URL}/reviews`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(revPayload)
    });
    const revData = await revRes.json();
    assert(revRes.status === 201 && revData.review.rating === 5, 'POST /api/reviews (Customer Rating 5★)');

    // 9. Get Product Reviews
    const getRevRes = await fetch(`${BASE_URL}/reviews/product/50000000-0000-0000-0000-000000000001`);
    const getRevData = await getRevRes.json();
    assert(getRevRes.status === 200 && getRevData.reviews.length >= 1, 'GET /api/reviews/product/:id', `(Count: ${getRevData.reviews?.length})`);

    console.log(`\n====================================================`);
    console.log(`🏁 Phase 4 Test Summary: ${passed} Passed, ${failed} Failed`);
    console.log(`====================================================\n`);

    if (failed > 0) process.exit(1);
  } catch (err) {
    console.error('Test execution error:', err);
    process.exit(1);
  }
}

runTests();
