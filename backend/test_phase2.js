// ============================================================================
// Phase 2 Automated API Test Suite
// Verifies Auth, Products, Artisans, Categories, and Stories REST endpoints
// ============================================================================

const BASE_URL = 'http://localhost:5000/api';

async function runTests() {
  console.log('🧪 Starting Phase 2 REST API Automated Tests...\n');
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
    // 1. Root API
    const rootRes = await fetch(`${BASE_URL}`);
    const rootData = await rootRes.json();
    assert(rootRes.status === 200 && rootData.endpoints, 'GET /api (API Directory)');

    // 2. Categories
    const catRes = await fetch(`${BASE_URL}/categories`);
    const catData = await catRes.json();
    assert(catRes.status === 200 && catData.categories.length === 8, 'GET /api/categories', `(Found ${catData.categories?.length} categories)`);

    // 3. Products Listing & Pagination
    const prodRes = await fetch(`${BASE_URL}/products?limit=10`);
    const prodData = await prodRes.json();
    assert(prodRes.status === 200 && prodData.products.length === 10 && prodData.total === 30, 'GET /api/products (Listing & Pagination)', `(Total: ${prodData.total})`);

    // 4. Products Search (Keyword)
    const searchRes = await fetch(`${BASE_URL}/products?search=bamboo`);
    const searchData = await searchRes.json();
    assert(searchRes.status === 200 && searchData.products.length >= 3, 'GET /api/products?search=bamboo', `(Found ${searchData.products?.length} matches)`);

    // 5. Products Sorting (Price Ascending)
    const sortRes = await fetch(`${BASE_URL}/products?sort=price_asc&limit=5`);
    const sortData = await sortRes.json();
    const isSorted = sortData.products[0].price <= sortData.products[1].price;
    assert(sortRes.status === 200 && isSorted, 'GET /api/products?sort=price_asc', `(First: ₹${sortData.products[0]?.price}, Second: ₹${sortData.products[1]?.price})`);

    // 6. Artisans Listing & Geo-coordinates
    const artRes = await fetch(`${BASE_URL}/artisans`);
    const artData = await artRes.json();
    const hasCoords = artData.artisans.every(a => a.latitude && a.longitude);
    assert(artRes.status === 200 && artData.artisans.length === 10 && hasCoords, 'GET /api/artisans (Directory & Map Coordinates)', `(${artData.artisans?.length} artisans with lat/lng)`);

    // 7. Craft Heritage Stories
    const storyRes = await fetch(`${BASE_URL}/stories`);
    const storyData = await storyRes.json();
    assert(storyRes.status === 200 && storyData.stories.length >= 3, 'GET /api/stories (Craft Heritage Stories)', `(Found ${storyData.stories?.length} stories)`);

    // 8. Auth: Customer Registration
    const regPayload = {
      name: 'Test Artisan Student',
      email: `student_${Date.now()}@college.edu`,
      password: 'Password123!',
      phone: '+91 9999988888',
      role: 'customer'
    };
    const regRes = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(regPayload)
    });
    const regData = await regRes.json();
    assert(regRes.status === 201 && regData.token && regData.user.role === 'customer', 'POST /api/auth/register (Customer Registration)');

    // 9. Auth: Login
    const loginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: regPayload.email, password: 'Password123!' })
    });
    const loginData = await loginRes.json();
    assert(loginRes.status === 200 && loginData.token, 'POST /api/auth/login (JWT Generation)');

    // 10. Auth: Protected Route /api/auth/me
    const meRes = await fetch(`${BASE_URL}/auth/me`, {
      headers: { 'Authorization': `Bearer ${loginData.token}` }
    });
    const meData = await meRes.json();
    assert(meRes.status === 200 && meData.user.email === regPayload.email, 'GET /api/auth/me (Protected Route with JWT)');

    console.log(`\n====================================================`);
    console.log(`🏁 Phase 2 Test Summary: ${passed} Passed, ${failed} Failed`);
    console.log(`====================================================\n`);

    if (failed > 0) process.exit(1);
    process.exit(0);
  } catch (err) {
    console.error('Test execution error:', err);
    process.exit(1);
  }
}

runTests();
