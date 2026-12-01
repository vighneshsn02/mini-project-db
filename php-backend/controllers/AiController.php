<?php
// ============================================================================
// AiController - Recommendations, Cultural Provenance & Craft Advisor
// ============================================================================

class AiController {
    private const KNOWLEDGE_BASE = [
        'Madhubani' => [
            'origin' => 'Mithila Region, Bihar (dating back to Ramayana era)',
            'gi_status' => 'GI Tagged (Geographical Indication No. 105)',
            'technique' => 'Twigs, bamboo nibs, and organic fingers with natural pigments extracted from indigo, marigold, and soot.',
            'sustainability' => '100% handmade cotton rag paper and vegetable mineral binders with zero synthetic chemicals.',
            'preservation' => 'Protects centuries of matriarchal storytelling and sacred nature worship.',
            'care' => 'Keep framed away from direct UV sunlight and damp walls. Dust glass with soft microfiber cloth.'
        ],
        'Bidriware' => [
            'origin' => 'Bidar, Karnataka (originated during 14th century Bahmani Sultanate)',
            'gi_status' => 'GI Tagged (Geographical Indication No. 11)',
            'technique' => 'Cast zinc-copper alloy engraved by hand, inlaid with 99.9% pure silver wire, and blackened using rare soil from Bidar Fort.',
            'sustainability' => 'Non-corrosive heirloom metalwork built to last generations without degradation.',
            'preservation' => 'Sustains fewer than 150 living master engravers upholding medieval Persian-Indian metallurgy.',
            'care' => 'Gently rub with dry soft flannel and edible oil once a year to restore deep luster.'
        ],
        'Terracotta' => [
            'origin' => 'Bankura & Bishnupur, West Bengal (ancient Indus Valley lineage)',
            'gi_status' => 'GI Tagged (Geographical Indication No. 377)',
            'technique' => 'Hand-sculpted riverbed alluvial clay, wheel-thrown parts assembled by hand, and pit-fired in wood-fueled kilns.',
            'sustainability' => '100% natural red clay returned harmlessly to earth when decomposed; zero plastic packaging.',
            'preservation' => 'Preserves traditional temple architecture motifs and rural terracotta horse folklore.',
            'care' => 'Dust with soft dry brush. Do not soak decorative terracotta in abrasive chemical soaps.'
        ],
        'Bamboo' => [
            'origin' => 'Western Ghats, Uttara Kannada, Karnataka & Assam',
            'gi_status' => 'Traditional Forest Craft Heritage',
            'technique' => 'Mature Bambusa vulgaris harvested sustainably, split into fine reeds, smoked against borer insects, and hand-woven.',
            'sustainability' => 'Carbon-negative renewable giant grass that grows up to 90cm per day with minimal water.',
            'preservation' => 'Provides year-round sustainable forest livelihood for indigenous tribal artisan communities.',
            'care' => 'Wipe with slightly damp cloth and allow to air dry completely. Avoid prolonged submersion in water.'
        ],
        'Blue Pottery' => [
            'origin' => 'Jaipur, Rajasthan (originated from Turko-Persian craft legacy)',
            'gi_status' => 'GI Tagged (Geographical Indication No. 71)',
            'technique' => 'Unique clay-free ceramic made from crushed quartz stone powder, powdered glass, Fullers earth, and natural gum.',
            'sustainability' => 'Low-temperature kiln fired with lead-free natural copper oxide and cobalt mineral glazes.',
            'preservation' => 'Protects Jaipurs 19th-century royal court patronized craft from factory ceramic obsolescence.',
            'care' => 'Hand wash with mild liquid soap and sponge. Do not place in microwave or dishwasher.'
        ],
        'Channapatna' => [
            'origin' => 'Channapatna, Ramanagara, Karnataka (Town of Toys)',
            'gi_status' => 'GI Tagged (Geographical Indication No. 13)',
            'technique' => 'Turned on high-speed wooden lathes using sustainably harvested Wrightia tinctoria and natural vegetable lacquer.',
            'sustainability' => 'Non-toxic, safe for toddlers, colored with turmeric, kumkum, and acacia resin.',
            'preservation' => 'Sustains Indias premier heritage toy-making village celebrated across the globe.',
            'care' => 'Keep in dry room environment. Wipe with soft cotton. Avoid water exposure.'
        ],
        'Pochampally' => [
            'origin' => 'Bhoodan Pochampally, Yadadri Bhuvanagiri, Telangana',
            'gi_status' => 'GI Tagged (Geographical Indication No. 4)',
            'technique' => 'Intricate double ikat (Pagdu Bandhu) where both warp and weft threads are tied and resist-dyed before handloom weaving.',
            'sustainability' => 'Pure mulberry silk and combed cotton hand-spun on traditional charkhas.',
            'preservation' => 'UNESCO Tentative Heritage craft maintaining mathematical warp symmetry passed through generations.',
            'care' => 'Dry clean recommended for initial washes; hand wash in cold water with mild silk detergent.'
        ],
        'Kutch' => [
            'origin' => 'Nirona & Bhuj, Kutch, Gujarat',
            'gi_status' => 'GI Tagged & UNESCO Recognized Craft',
            'technique' => 'Hand-stitched glass shisha mirrorwork and silk thread embroidery on handspun Kala cotton.',
            'sustainability' => 'Zero chemical dyes, 100% natural fibers and hand-spun organic cotton.',
            'preservation' => 'Keeps pastoral tribal textile heritages thriving in rural Kutch.',
            'care' => 'Gently steam iron on reverse side; spot clean only to preserve embroidery and mirrors.'
        ],
        'Coir' => [
            'origin' => 'Alappuzha & Kollam, Kerala',
            'gi_status' => 'GI Tagged (Geographical Indication No. 8)',
            'technique' => 'Naturally retted coconut husks beaten into golden fiber, spun into yarn, and hand-loomed.',
            'sustainability' => '100% biodegradable upcycled agricultural byproduct with high durability.',
            'preservation' => 'Backbone of rural coastal women artisans in Keralas backwaters.',
            'care' => 'Shake outside to remove loose dust. Vacuum gently with brush attachment.'
        ],
        'Varanasi' => [
            'origin' => 'Varanasi, Uttar Pradesh (Holy City of Kashi)',
            'gi_status' => 'GI Tagged (Geographical Indication No. 457)',
            'technique' => 'Seasoned white teak wood hand-carved and turned on hand lathes with natural shellac and beeswax.',
            'sustainability' => 'Eco-safe timber from planned forestry plantations with natural non-toxic resin finishing.',
            'preservation' => 'Replaces plastic novelties with biodegradable sacred folk figurines.',
            'care' => 'Keep away from damp areas. Buff with dry flannel cloth.'
        ]
    ];

    public static function recommendations(): void {
        $pdo = get_db();
        $productId = $_GET['productId'] ?? null;
        $categoryId = $_GET['categoryId'] ?? null;
        $limit = max(1, (int)($_GET['limit'] ?? 6));

        $rows = $pdo->query('SELECT * FROM products')->fetchAll();
        $allProducts = array_map(fn($p) => enrich_product($pdo, $p), $rows);

        $target = null;
        if ($productId) {
            foreach ($allProducts as $p) {
                if ($p['id'] === $productId) {
                    $target = $p;
                    break;
                }
            }
        }

        $scored = [];
        foreach ($allProducts as $p) {
            if ($productId && $p['id'] === $productId) {
                continue;
            }
            $score = 65;
            $reasons = [];

            if ($target) {
                if ($p['category_id'] === $target['category_id']) {
                    $score += 22;
                    $reasons[] = "Similar {$p['category_name']} craft";
                }
                if ($p['artisan_id'] === $target['artisan_id']) {
                    $score += 15;
                    $reasons[] = "By the same master artisan ({$p['artisan_name']})";
                }
                if (abs($p['price'] - $target['price']) <= 800) {
                    $score += 8;
                    $reasons[] = 'Similar price tier';
                }
            }

            if ($categoryId && $p['category_id'] === $categoryId) {
                $score += 20;
                $reasons[] = "Popular in {$p['category_name']}";
            }

            if ($p['average_rating'] >= 4.7) {
                $score += 10;
                $reasons[] = "Top-rated heritage craftsmanship (★{$p['average_rating']})";
            }

            $p['recommendation_score'] = min(max($score, 68), 98);
            $p['ai_reason'] = $reasons[0] ?? "Handpicked authentic craft by {$p['artisan_name']}";
            $p['match_tags'] = array_slice($reasons, 0, 3);
            $scored[] = $p;
        }

        usort($scored, fn($a, $b) => $b['recommendation_score'] <=> $a['recommendation_score']);

        json_response([
            'success' => true,
            'count' => min($limit, count($scored)),
            'recommendations' => array_slice($scored, 0, $limit)
        ]);
    }

    public static function explain(string $productId): void {
        $pdo = get_db();
        $stmt = $pdo->prepare('SELECT * FROM products WHERE id = ? LIMIT 1');
        $stmt->execute([$productId]);
        $product = $stmt->fetch();

        if (!$product) {
            json_response(['success' => false, 'message' => 'Product or cultural craft record not found.'], 404);
        }

        $stmtArt = $pdo->prepare('SELECT * FROM artisans WHERE id = ? LIMIT 1');
        $stmtArt->execute([$product['artisan_id']]);
        $artisan = $stmtArt->fetch();

        $stmtCat = $pdo->prepare('SELECT * FROM categories WHERE id = ? LIMIT 1');
        $stmtCat->execute([$product['category_id']]);
        $category = $stmtCat->fetch();

        $kb = null;
        foreach (self::KNOWLEDGE_BASE as $key => $entry) {
            $k = strtolower($key);
            if (
                str_contains(strtolower($product['name']), $k) ||
                str_contains(strtolower($product['craft_type'] ?? ''), $k) ||
                str_contains(strtolower($artisan['craft_type'] ?? ''), $k) ||
                str_contains(strtolower($category['name'] ?? ''), $k)
            ) {
                $kb = $entry;
                break;
            }
        }

        $insight = [
            'productId' => $product['id'],
            'productName' => $product['name'],
            'craftType' => $product['craft_type'] ?: ($artisan['craft_type'] ?? 'Traditional Indian Craft'),
            'artisanName' => $artisan['name'] ?? 'Master Artisan',
            'artisanLocation' => $artisan ? "{$artisan['location']}, {$artisan['state']}" : 'India',
            'artisanExperience' => $artisan ? "{$artisan['experience']} years" : 'Over two decades',
            'giTagged' => $kb ? str_contains($kb['gi_status'], 'GI Tagged') : false,
            'giStatus' => $kb['gi_status'] ?? 'Authentic Traditional Indian Handicraft',
            'heritageOrigin' => $kb['origin'] ?? ('Indigenous regional artisan guild of ' . ($artisan['state'] ?? 'India')),
            'craftTechnique' => $kb['technique'] ?? "Meticulously handcrafted using {$product['material']} and generational knowledge.",
            'sustainabilityFootprint' => $kb['sustainability'] ?? "Zero plastic; constructed with eco-friendly renewable {$product['material']}.",
            'culturalPreservation' => $kb['preservation'] ?? 'Directly supports traditional handicraft livelihoods across rural India.',
            'careInstructions' => $kb['care'] ?? 'Clean with a soft dry lint-free cloth and keep away from prolonged moisture.',
            'storyExcerpt' => $artisan['description'] ?? 'Preserving the heartbeat of Indian traditional craft.',
            'aiGeneratedAt' => gmdate('c')
        ];

        json_response(['success' => true, 'insight' => $insight]);
    }

    public static function craftAdvisor(): void {
        $pdo = get_db();
        $body = get_json_body();
        $query = strtolower($body['query'] ?? '');
        $occasion = $body['occasion'] ?? '';
        $budget = (float)($body['budget'] ?? 0);

        if ($occasion === 'housewarming' || str_contains($query, 'housewarming') || str_contains($query, 'decor')) {
            $advice = 'For housewarming ceremonies, traditional Bidriware vases, Bankura terracotta horses, or Jaipur Blue Pottery wall plates bring timeless Indian warmth.';
            $suggestedCategory = 'Home Decor';
        } elseif ($occasion === 'wedding' || str_contains($query, 'wedding') || str_contains($query, 'gift')) {
            $advice = 'For weddings and auspicious milestones, pure mulberry silk Pochampally Ikat sarees or heirloom Bidriware silver-inlaid boxes are treasured gifts.';
            $suggestedCategory = 'Textiles & Handloom';
        } elseif ($occasion === 'kids' || str_contains($query, 'toy') || str_contains($query, 'child')) {
            $advice = 'For children, GI-tagged Channapatna wooden lathe-turned toys are 100% natural, non-toxic, and colored with organic vegetable dyes.';
            $suggestedCategory = 'Woodwork & Toys';
        } else {
            $advice = 'Every craft on Local Artisan Market is handmade by registered Indian master artisans using sustainably sourced indigenous materials.';
            $suggestedCategory = null;
        }

        if ($budget > 0) {
            $stmt = $pdo->prepare('SELECT * FROM products WHERE stock > 0 AND price <= ? LIMIT 3');
            $stmt->execute([$budget]);
        } else {
            $stmt = $pdo->query('SELECT * FROM products WHERE stock > 0 LIMIT 3');
        }
        $products = array_map(fn($p) => enrich_product($pdo, $p), $stmt->fetchAll());

        json_response([
            'success' => true,
            'advice' => $advice,
            'suggestedCategory' => $suggestedCategory,
            'recommendedProducts' => $products
        ]);
    }
}
