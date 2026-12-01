// ============================================================================
// Phase 6 Automated Test Script: Smart AI Recommendations & Geographic Artisan Map
// ============================================================================

const BASE_URL = 'http://localhost:5000/api';

async function runPhase6Tests() {
  console.log('\n======================================================');
  console.log('🧪 Starting Phase 6 Test Suite: AI Recommendations & Map Data');
  console.log('======================================================\n');

  let passed = 0;
  let failed = 0;

  const assert = (condition, title, details = '') => {
    if (condition) {
      console.log(`  ✅ PASS: ${title}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${title} - ${details}`);
      failed++;
    }
  };

  try {
    // 1. Health check
    console.log('1. Checking Server Status...');
    const healthRes = await fetch(`${BASE_URL}/health`);
    const health = await healthRes.json();
    assert(health.status === 'healthy', 'Server is healthy and online');

    // 2. Artisans with Coordinates for Leaflet Map
    console.log('\n2. Testing Artisan Coordinates for Leaflet Map...');
    const artisansRes = await fetch(`${BASE_URL}/artisans`);
    const artisansData = await artisansRes.json();
    assert(artisansData.success && artisansData.artisans.length >= 10, 'Fetched artisan directory with >= 10 artisans');

    const validCoordinates = artisansData.artisans.every(a =>
      typeof a.latitude === 'number' &&
      typeof a.longitude === 'number' &&
      a.latitude > 8 && a.latitude < 37 &&
      a.longitude > 68 && a.longitude < 98
    );
    assert(validCoordinates, 'All artisans have valid Indian GPS coordinates (lat 8-37, lon 68-98)');

    // 3. AI Cold-Start Recommendations
    console.log('\n3. Testing Cold-Start AI Recommendations...');
    const coldRecRes = await fetch(`${BASE_URL}/ai/recommendations?limit=4`);
    const coldRecData = await coldRecRes.json();
    assert(coldRecData.success && coldRecData.recommendations.length === 4, 'Cold-start AI recommendations returned 4 products');
    assert(coldRecData.recommendations[0].recommendation_score >= 60, 'Recommendations contain valid recommendation_score');
    assert(Boolean(coldRecData.recommendations[0].ai_reason), `Top recommendation has AI rationale: "${coldRecData.recommendations[0].ai_reason}"`);

    // 4. Product-Specific Content-Based Recommendations
    console.log('\n4. Testing Product-Based AI Recommendations...');
    const targetProduct = coldRecData.recommendations[0];
    const prodRecRes = await fetch(`${BASE_URL}/ai/recommendations?productId=${targetProduct.id}&limit=4`);
    const prodRecData = await prodRecRes.json();
    assert(prodRecData.success && prodRecData.recommendations.length > 0, `Generated recommendations related to "${targetProduct.name}"`);
    assert(!prodRecData.recommendations.some(p => p.id === targetProduct.id), 'Target product itself is excluded from recommendations');

    // 5. Cultural Provenance Insight Explainer
    console.log('\n5. Testing Cultural Craft Heritage Insight Explainer...');
    const insightRes = await fetch(`${BASE_URL}/ai/explain/${targetProduct.id}`);
    const insightData = await insightRes.json();
    assert(insightData.success && insightData.insight, 'Retrieved AI Cultural Provenance Insight');
    assert(Boolean(insightData.insight.craftTechnique), 'Insight contains artisan craft technique details');
    assert(Boolean(insightData.insight.careInstructions), 'Insight contains traditional care instructions');
    assert(Boolean(insightData.insight.heritageOrigin), `Heritage origin documented: "${insightData.insight.heritageOrigin.slice(0, 50)}..."`);

    // 6. Interactive Craft Advisory Engine
    console.log('\n6. Testing Interactive Craft Advisor...');
    const advisorRes = await fetch(`${BASE_URL}/ai/craft-advisor`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        occasion: 'housewarming',
        query: 'What traditional craft is best for a new home?',
        budget: 3000
      })
    });
    const advisorData = await advisorRes.json();
    assert(advisorData.success && Boolean(advisorData.advice), 'Craft advisor responded with cultural gift guidance');
    assert(advisorData.recommendedProducts.length > 0, 'Craft advisor provided budget-aligned product pairings');

    console.log('\n======================================================');
    console.log(`📊 Phase 6 Backend Verification Complete: ${passed} Passed, ${failed} Failed`);
    console.log('======================================================\n');
  } catch (error) {
    console.error('Phase 6 Test Execution Error:', error);
  }
}

runPhase6Tests();
