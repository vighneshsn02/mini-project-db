// ============================================================================
// Phase 5 Automated Portal API Test Suite
// Verifies Artisan & Admin Portal Endpoints, KYC, and Workshop Management
// ============================================================================

const BASE_URL = 'http://localhost:5000/api';

async function runTests() {
  console.log('🧪 Starting Phase 5 Artisan & Admin Portal Automated Tests...\n');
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
    // 1. Login as Admin
    const adminLoginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@artisanmarket.org', password: 'Password123!' })
    });
    const adminLoginData = await adminLoginRes.json();
    const adminToken = adminLoginData.token;
    assert(adminLoginRes.status === 200 && adminToken, 'Login as Admin Master');

    // 2. GET /api/admin/stats
    const statsRes = await fetch(`${BASE_URL}/admin/stats`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    const statsData = await statsRes.json();
    assert(statsRes.status === 200 && statsData.stats.totalArtisans >= 10, 'GET /api/admin/stats (Platform Metrics)', `(Total Users: ${statsData.stats.totalUsers}, Revenue: ₹${statsData.stats.totalRevenue})`);

    // 3. GET /api/admin/users
    const usersRes = await fetch(`${BASE_URL}/admin/users`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    const usersData = await usersRes.json();
    assert(usersRes.status === 200 && usersData.users.length >= 10, 'GET /api/admin/users (User Directory)', `(Total: ${usersData.users.length})`);

    // 4. GET /api/admin/artisans & Approve Verification
    const artisansRes = await fetch(`${BASE_URL}/admin/artisans`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    const artisansData = await artisansRes.json();
    const targetArtisan = artisansData.artisans[0];
    assert(artisansRes.status === 200 && targetArtisan, 'GET /api/admin/artisans (Artisan Applications)');

    const approveRes = await fetch(`${BASE_URL}/admin/artisans/${targetArtisan.id}/approve`, {
      method: 'PUT',
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    const approveData = await approveRes.json();
    assert(approveRes.status === 200 && approveData.artisan.verification_status === 'approved', 'PUT /api/admin/artisans/:id/approve (Artisan KYC Approval)');

    // 5. Login as Master Artisan (Rajesh Naik)
    const artisanLoginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'rajesh.naik@artisan.org', password: 'Password123!' })
    });
    const artisanLoginData = await artisanLoginRes.json();
    const artisanToken = artisanLoginData.token;
    assert(artisanLoginRes.status === 200 && artisanToken, 'Login as Master Artisan (Rajesh Naik)');

    // 6. Artisan Lists a New Handmade Creation (POST /api/products)
    const newProductPayload = {
      name: 'Kumta Handwoven Decorative Bamboo Lantern',
      description: 'Cylindrical ambient lantern crafted from forest-seasoned bamboo strips.',
      price: 1350,
      category_id: '40000000-0000-0000-0000-000000000001',
      material: 'Organic Green Bamboo & Jute Cord',
      stock: 12,
      production_time: '4 days',
      craft_type: 'Traditional Bamboo Craft',
      image_url: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&auto=format&fit=crop&q=80'
    };
    const createProdRes = await fetch(`${BASE_URL}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${artisanToken}`
      },
      body: JSON.stringify(newProductPayload)
    });
    const createProdData = await createProdRes.json();
    const newProductId = createProdData.product?.id;
    assert(createProdRes.status === 201 && newProductId, 'POST /api/products (Artisan Product Creation)');

    // 7. Artisan Edits Product Stock (PUT /api/products/:id)
    const updateProdRes = await fetch(`${BASE_URL}/products/${newProductId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${artisanToken}`
      },
      body: JSON.stringify({ stock: 25 })
    });
    const updateProdData = await updateProdRes.json();
    assert(updateProdRes.status === 200 && updateProdData.product.stock === 25, 'PUT /api/products/:id (Artisan Stock Update)');

    // 8. Artisan Views Incoming Workshop Orders (GET /api/orders)
    const artisanOrdersRes = await fetch(`${BASE_URL}/orders`, {
      headers: { 'Authorization': `Bearer ${artisanToken}` }
    });
    const artisanOrdersData = await artisanOrdersRes.json();
    assert(artisanOrdersRes.status === 200 && Array.isArray(artisanOrdersData.orders), 'GET /api/orders (Artisan Incoming Orders)');

    console.log(`\n====================================================`);
    console.log(`🏁 Phase 5 Test Summary: ${passed} Passed, ${failed} Failed`);
    console.log(`====================================================\n`);

    if (failed > 0) process.exit(1);
  } catch (err) {
    console.error('Test execution error:', err);
    process.exit(1);
  }
}

runTests();
