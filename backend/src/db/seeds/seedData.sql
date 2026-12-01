-- ============================================================================
-- Local Artisan Handicraft & Market - Comprehensive Seed Dataset
-- Authentic Indian Artisan Profiles, Crafts, Products, Reviews & Heritage Stories
-- ============================================================================

-- Clean existing data
TRUNCATE TABLE wishlist, reviews, order_items, orders, craft_stories, products, categories, artisans, users CASCADE;

-- ----------------------------------------------------------------------------
-- 1. USERS (Admin, Artisans & Customers)
-- ----------------------------------------------------------------------------
-- Admin
INSERT INTO users (id, name, email, phone, role) VALUES
('00000000-0000-0000-0000-000000000001', 'Admin Master', 'admin@artisanmarket.org', '+91 9876543210', 'admin');

-- 10 Artisans Users
INSERT INTO users (id, name, email, phone, role) VALUES
('10000000-0000-0000-0000-000000000001', 'Rajesh Naik', 'rajesh.naik@artisan.org', '+91 9448123451', 'artisan'),
('10000000-0000-0000-0000-000000000002', 'Rukmani Devi', 'rukmani.devi@artisan.org', '+91 9835123452', 'artisan'),
('10000000-0000-0000-0000-000000000003', 'Balaram Prajapati', 'balaram.pottery@artisan.org', '+91 9732123453', 'artisan'),
('10000000-0000-0000-0000-000000000004', 'Syed Ghouse Mohiuddin', 'ghouse.bidri@artisan.org', '+91 9480123454', 'artisan'),
('10000000-0000-0000-0000-000000000005', 'Anandi Ben Patel', 'anandi.kutch@artisan.org', '+91 9924123455', 'artisan'),
('10000000-0000-0000-0000-000000000006', 'Mohan Lal Sharma', 'mohan.jaipurpottery@artisan.org', '+91 9414123456', 'artisan'),
('10000000-0000-0000-0000-000000000007', 'K. Narayana Rao', 'narayana.pochampally@artisan.org', '+91 9848123457', 'artisan'),
('10000000-0000-0000-0000-000000000008', 'Syed Abdul Rahman', 'abdul.channapatna@artisan.org', '+91 9845123458', 'artisan'),
('10000000-0000-0000-0000-000000000009', 'Shobha Kurup', 'shobha.coir@artisan.org', '+91 9447123459', 'artisan'),
('10000000-0000-0000-0000-000000000010', 'Govindram Verma', 'govind.varanasi@artisan.org', '+91 9450123460', 'artisan');

-- 20 Sample Customers
INSERT INTO users (id, name, email, phone, role) VALUES
('20000000-0000-0000-0000-000000000001', 'Aditi Rao', 'aditi.rao@gmail.com', '+91 9820011101', 'customer'),
('20000000-0000-0000-0000-000000000002', 'Rohan Kulkarni', 'rohan.k@gmail.com', '+91 9820011102', 'customer'),
('20000000-0000-0000-0000-000000000003', 'Pooja Hegde', 'pooja.h@yahoo.com', '+91 9820011103', 'customer'),
('20000000-0000-0000-0000-000000000004', 'Vikramaditya Roy', 'vikram.roy@outlook.com', '+91 9820011104', 'customer'),
('20000000-0000-0000-0000-000000000005', 'Meera Subramanian', 'meera.s@gmail.com', '+91 9820011105', 'customer'),
('20000000-0000-0000-0000-000000000006', 'Arjun Sen', 'arjun.sen@gmail.com', '+91 9820011106', 'customer'),
('20000000-0000-0000-0000-000000000007', 'Deepa Murthy', 'deepa.m@gmail.com', '+91 9820011107', 'customer'),
('20000000-0000-0000-0000-000000000008', 'Karthik Varma', 'karthik.v@hotmail.com', '+91 9820011108', 'customer'),
('20000000-0000-0000-0000-000000000009', 'Sneha Deshmukh', 'sneha.d@gmail.com', '+91 9820011109', 'customer'),
('20000000-0000-0000-0000-000000000010', 'Nikhil Nair', 'nikhil.nair@gmail.com', '+91 9820011110', 'customer'),
('20000000-0000-0000-0000-000000000011', 'Ananya Sengupta', 'ananya.s@gmail.com', '+91 9820011111', 'customer'),
('20000000-0000-0000-0000-000000000012', 'Prashant Iyer', 'prashant.i@gmail.com', '+91 9820011112', 'customer'),
('20000000-0000-0000-0000-000000000013', 'Neha Choudhary', 'neha.c@gmail.com', '+91 9820011113', 'customer'),
('20000000-0000-0000-0000-000000000014', 'Gaurav Bhatia', 'gaurav.b@gmail.com', '+91 9820011114', 'customer'),
('20000000-0000-0000-0000-000000000015', 'Tanvi Mahajan', 'tanvi.m@gmail.com', '+91 9820011115', 'customer'),
('20000000-0000-0000-0000-000000000016', 'Rahul Joshi', 'rahul.j@gmail.com', '+91 9820011116', 'customer'),
('20000000-0000-0000-0000-000000000017', 'Sunita Pillai', 'sunita.p@gmail.com', '+91 9820011117', 'customer'),
('20000000-0000-0000-0000-000000000018', 'Vivek Singhania', 'vivek.s@gmail.com', '+91 9820011118', 'customer'),
('20000000-0000-0000-0000-000000000019', 'Kavita Menon', 'kavita.m@gmail.com', '+91 9820011119', 'customer'),
('20000000-0000-0000-0000-000000000020', 'Abhinav Nambiar', 'abhinav.n@gmail.com', '+91 9820011120', 'customer');

-- ----------------------------------------------------------------------------
-- 2. ARTISANS PROFILES (With accurate geographic coordinates for Leaflet)
-- ----------------------------------------------------------------------------
INSERT INTO artisans (id, user_id, name, profile_image, location, district, state, craft_type, experience, description, latitude, longitude, verification_status) VALUES
('30000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'Rajesh Naik', 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&auto=format&fit=crop&q=80', 'Kumta, Uttara Kannada', 'Uttara Kannada', 'Karnataka', 'Traditional Bamboo Craft', 18, 'Master craftsman dedicated to sustainable bamboo homeware and intricate decorative wickerwork passed through 4 generations.', 14.4258, 74.4172, 'approved'),
('30000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000002', 'Rukmani Devi', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80', 'Ranti Village, Madhubani', 'Madhubani', 'Bihar', 'Madhubani / Mithila Painting', 25, 'National award recipient creating authentic Mithila paintings on handmade paper using twigs, nibs, and organic plant extracts.', 26.3547, 86.0747, 'approved'),
('30000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000003', 'Balaram Prajapati', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80', 'Panchmura, Bankura', 'Bankura', 'West Bengal', 'Terracotta Craft', 22, 'Renowned terracotta sculptor famed for traditional Bankura ritual horses, temple tiles, and eco-friendly red clay tableware.', 23.2323, 87.0715, 'approved'),
('30000000-0000-0000-0000-000000000004', '10000000-0000-0000-0000-000000000004', 'Syed Ghouse Mohiuddin', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80', 'Old City, Bidar', 'Bidar', 'Karnataka', 'Bidriware Silver Inlay', 30, 'Custodian of 500-year-old Bahmani metal artistry, embedding pure 99.9% silver wire onto blackened zinc-copper alloys.', 17.9104, 77.5199, 'approved'),
('30000000-0000-0000-0000-000000000005', '10000000-0000-0000-0000-000000000005', 'Anandi Ben Patel', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80', 'Bhuj, Kutch', 'Kutch', 'Gujarat', 'Kutch Rogan & Embroidery', 19, 'Practitioner of castor-oil Rogan painting and mirrorwork textile embroidery, keeping pastoral tribal heritages thriving.', 23.2420, 69.6669, 'approved'),
('30000000-0000-0000-0000-000000000006', '10000000-0000-0000-0000-000000000006', 'Mohan Lal Sharma', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&auto=format&fit=crop&q=80', 'Kot Jeweler, Jaipur', 'Jaipur', 'Rajasthan', 'Jaipur Blue Pottery', 27, 'Master of clay-free quartz pottery decorated with cobalt oxides and Egyptian paste firing recipes.', 26.9124, 75.7873, 'approved'),
('30000000-0000-0000-0000-000000000007', '10000000-0000-0000-0000-000000000007', 'K. Narayana Rao', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&auto=format&fit=crop&q=80', 'Bhoodan Pochampally, Yadadri', 'Yadadri Bhuvanagiri', 'Telangana', 'Pochampally Ikat Handloom', 32, 'Master handloom weaver celebrated for mathematical Pagdu Bandhu warp-and-weft tie-dye geometric silk sarees.', 17.3456, 78.8152, 'approved'),
('30000000-0000-0000-0000-000000000008', '10000000-0000-0000-0000-000000000008', 'Syed Abdul Rahman', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&auto=format&fit=crop&q=80', 'Gombegala Ooru, Channapatna', 'Ramanagara', 'Karnataka', 'Channapatna Wooden Toys', 16, 'Creates non-toxic, safe children toys using Ivary wood (Wrightia tinctoria) and organic vegetable lacquers.', 12.6518, 77.2089, 'approved'),
('30000000-0000-0000-0000-000000000009', '10000000-0000-0000-0000-000000000009', 'Shobha Kurup', 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=600&auto=format&fit=crop&q=80', 'Muhamma, Alappuzha', 'Alappuzha', 'Kerala', 'Eco Golden Coir Craft', 14, 'Transforms raw coconut husk fibers into biodegradable rugs, decorative garden planters, and sculpted home decor.', 9.4981, 76.3388, 'approved'),
('30000000-0000-0000-0000-000000000010', '10000000-0000-0000-0000-000000000010', 'Govindram Verma', 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=600&auto=format&fit=crop&q=80', 'Khojwan, Varanasi', 'Varanasi', 'Uttar Pradesh', 'Varanasi Wooden Lacquerware', 21, 'Preserves age-old wood-turning techniques carving miniature deities, educational games, and vermillion pots.', 25.3176, 82.9739, 'approved');

-- ----------------------------------------------------------------------------
-- 3. CATEGORIES (8 Handicraft Categories)
-- ----------------------------------------------------------------------------
INSERT INTO categories (id, name, description, image) VALUES
('40000000-0000-0000-0000-000000000001', 'Bamboo & Cane Crafts', 'Eco-friendly, hand-woven bamboo baskets, lamp shades, and home decor from Western Ghats and North East India.', 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&auto=format&fit=crop&q=80'),
('40000000-0000-0000-0000-000000000002', 'Pottery & Terracotta', 'Hand-thrown earthen clay ceramics, Bankura horses, terracotta cookware, and Jaipur blue pottery.', 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&auto=format&fit=crop&q=80'),
('40000000-0000-0000-0000-000000000003', 'Handloom & Textiles', 'Heritage weave sarees, ikat fabrics, Kutchi embroidered stoles, and natural dyed artisan apparel.', 'https://images.unsplash.com/photo-1606744888344-493238955de0?w=800&auto=format&fit=crop&q=80'),
('40000000-0000-0000-0000-000000000004', 'Wooden Crafts & Toys', 'GI-tagged non-toxic Channapatna lac-turnery toys, carved teak decor, and folk figurines.', 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&auto=format&fit=crop&q=80'),
('40000000-0000-0000-0000-000000000005', 'Traditional Paintings', 'Folk and tribal artworks including Madhubani, Pattachitra, Warli, and Rogan art on cloth and paper.', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=800&auto=format&fit=crop&q=80'),
('40000000-0000-0000-0000-000000000006', 'Metal Inlay & Bidriware', 'Intricate silver and brass wire inlays on blackened zinc alloys originating from historical Deccan courts.', 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&auto=format&fit=crop&q=80'),
('40000000-0000-0000-0000-000000000007', 'Eco-Coir & Natural Fiber', 'Biodegradable coconut coir table mats, jute planters, and fiber wall hangings from coastal groves.', 'https://images.unsplash.com/photo-1590402494587-44b71d7772f6?w=800&auto=format&fit=crop&q=80'),
('40000000-0000-0000-0000-000000000008', 'Traditional Jewelry & Accessories', 'Handmade brass filigree, lac bangles, terracotta neckpieces, and seed jewelry.', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop&q=80');

-- ----------------------------------------------------------------------------
-- 4. PRODUCTS (30 Distinct Indian Handicrafts)
-- ----------------------------------------------------------------------------
INSERT INTO products (id, artisan_id, category_id, name, description, price, material, stock, production_time, image_url) VALUES
-- Rajesh Naik (Bamboo)
('50000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000001', 'Handwoven Bamboo Fruit Basket', 'Natural untreated bamboo lattice basket hand-split and woven for optimal kitchen air circulation.', 650.00, 'Treated Forest Bamboo', 24, '3 days', 'https://images.unsplash.com/photo-1595079672139-cdc4b0b44714?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000001', 'Artisan Bamboo Pendant Lamp Shade', 'Contemporary bell-shaped hanging lampshade that casts warm geometric shadow play on living room walls.', 1250.00, 'Fine Cane & Bamboo Strips', 15, '5 days', 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000003', '30000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000001', 'Handcrafted Bamboo Tea Coaster Set (6 Pcs)', 'Set of six hexagonal bamboo coasters coated with natural herbal resin to resist hot beverage stains.', 480.00, 'Smoked Bamboo & Cane', 40, '2 days', 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?w=800&auto=format&fit=crop&q=80'),

-- Rukmani Devi (Madhubani)
('50000000-0000-0000-0000-000000000004', '30000000-0000-0000-0000-000000000002', '40000000-0000-0000-0000-000000000005', 'Tree of Life Madhubani Painting', 'Traditional Kohbar-style painting symbolizing fertility and harmony, rendered using bamboo nibs and vegetable dyes.', 2400.00, 'Handmade Khadi Paper & Natural Dyes', 8, '7 days', 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000005', '30000000-0000-0000-0000-000000000002', '40000000-0000-0000-0000-000000000005', 'Handpainted Mithila Sun Wall Hanging', 'Vibrant round wooden disc featuring Surya Bhagwan, colored with indigo, turmeric, and marigold extracts.', 1650.00, 'Recycled Wood & Organic Pigments', 12, '4 days', 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000006', '30000000-0000-0000-0000-000000000002', '40000000-0000-0000-0000-000000000005', 'Mithila Peacock Bookmark & Postcard Folio', 'Collector box of 5 unique handmade bookmark motifs inspired by traditional wedding rituals.', 450.00, 'Handmade Cotton Rag Paper', 30, '2 days', 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80'),

-- Balaram Prajapati (Terracotta)
('50000000-0000-0000-0000-000000000007', '30000000-0000-0000-0000-000000000003', '40000000-0000-0000-0000-000000000002', 'Traditional Bankura Terracotta Horse Pair', 'The iconic erect-eared folk horse of Panchmura, hollow-moulded and fired in open wood kilns.', 1800.00, 'Alluvial Terracotta Clay', 10, '6 days', 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000008', '30000000-0000-0000-0000-000000000003', '40000000-0000-0000-0000-000000000002', 'Handmade Earthen Cooking Handi with Lid', 'Non-toxic, porous red clay pot that preserves food nutrients and imparts a rich earthy aroma.', 890.00, 'Natural Red Earthenware', 25, '3 days', 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000009', '30000000-0000-0000-0000-000000000003', '40000000-0000-0000-0000-000000000002', 'Terracotta Windchime with Hand-carved Bells', 'Rustic acoustic bell cluster decorated with geometric tribal incisions for balconies and entryways.', 750.00, 'Terracotta & Jute Twine', 18, '3 days', 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=80'),

-- Syed Ghouse (Bidriware)
('50000000-0000-0000-0000-000000000010', '30000000-0000-0000-0000-000000000004', '40000000-0000-0000-0000-000000000006', 'Bidriware Silver Inlay Floral Vase', 'Cast alloy vase darkened with historical Bidar fort soil, embedded with genuine pure silver wire florals.', 3800.00, 'Zinc-Copper Alloy & 99.9% Silver', 6, '12 days', 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000011', '30000000-0000-0000-0000-000000000004', '40000000-0000-0000-0000-000000000006', 'Silver Inlay Bidri Visiting Card Holder', 'Executive pocket business card case adorned with starry Persian geometric motifs in silver foil.', 1450.00, 'Blackened Alloy & Pure Silver', 14, '5 days', 'https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000012', '30000000-0000-0000-0000-000000000004', '40000000-0000-0000-0000-000000000006', 'Star-Patterned Bidriware Coaster (Pair)', 'Two regal coasters featuring the heritage Deccan starburst motif hand-chiseled and inlaid.', 1950.00, 'Bidri Metal & Fine Silver', 9, '6 days', 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=800&auto=format&fit=crop&q=80'),

-- Anandi Patel (Kutch Embroidery)
('50000000-0000-0000-0000-000000000013', '30000000-0000-0000-0000-000000000005', '40000000-0000-0000-0000-000000000003', 'Hand-Embroidered Kutchi Mirrorwork Dupatta', 'Pure cotton stole hand-stitched by Rabari women with genuine glass mirrors and chain stitch embroidery.', 2800.00, 'Handspun Cotton & Glass Mirrors', 11, '14 days', 'https://images.unsplash.com/photo-1606744888344-493238955de0?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000014', '30000000-0000-0000-0000-000000000005', '40000000-0000-0000-0000-000000000003', 'Kutch Patchwork Bohemian Tote Bag', 'Durable artisan shoulder tote crafted from vintage upcycled textile fragments and braided straps.', 1150.00, 'Recycled Artisan Cotton & Brass Bells', 22, '4 days', 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000015', '30000000-0000-0000-0000-000000000005', '40000000-0000-0000-0000-000000000003', 'Embroidered Shisha Wall Tapestry', 'Geometric square tapestry displaying ancient tribal protection sigils and tiny reflective mirrors.', 1750.00, 'Dyed Cotton Canvas & Silk Thread', 10, '8 days', 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80'),

-- Mohan Lal Sharma (Jaipur Blue Pottery)
('50000000-0000-0000-0000-000000000016', '30000000-0000-0000-0000-000000000006', '40000000-0000-0000-0000-000000000002', 'Jaipur Blue Pottery Decorative Wall Plate (10")', 'Stunning turquoise and cobalt plate adorned with Persian Arabesque and bird motifs, ready to mount.', 1600.00, 'Quartz Powder, Glass & Natural Gum', 15, '5 days', 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000017', '30000000-0000-0000-0000-000000000006', '40000000-0000-0000-0000-000000000002', 'Blue Pottery Handpainted Ceramic Planter', 'Cylindrical indoor succulent planter that will never develop cracks or clay erosion.', 950.00, 'Glazed Blue Ceramic Paste', 20, '4 days', 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000018', '30000000-0000-0000-0000-000000000006', '40000000-0000-0000-0000-000000000002', 'Handcrafted Blue Pottery Ceramic Door Knobs (Set of 4)', 'Decorative cabinet hardware hand-painted with delicate floral spirals.', 680.00, 'Quartzite Paste & Brass Fixtures', 35, '2 days', 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=80'),

-- K. Narayana Rao (Pochampally Ikat)
('50000000-0000-0000-0000-000000000019', '30000000-0000-0000-0000-000000000007', '40000000-0000-0000-0000-000000000003', 'Handloom Pure Mulberry Silk Pochampally Saree', 'GI-certified double ikat saree with razor-sharp geometric diamond borders woven on pit looms.', 6800.00, '100% Pure Mulberry Silk', 5, '21 days', 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000020', '30000000-0000-0000-0000-000000000007', '40000000-0000-0000-0000-000000000003', 'Pochampally Cotton Table Runner & Napkins', 'Earth-toned ikat dining runner with 6 matching cotton napkins hand-dyed with indigo and madder root.', 1350.00, 'Handspun Combed Cotton', 18, '4 days', 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000021', '30000000-0000-0000-0000-000000000007', '40000000-0000-0000-0000-000000000003', 'Ikat Weave Unisex Scarf', 'Lightweight breathable neck muffler featuring modern checkered ikat motifs.', 850.00, 'Organic Handloom Cotton', 25, '3 days', 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800&auto=format&fit=crop&q=80'),

-- Syed Abdul Rahman (Channapatna Toys)
('50000000-0000-0000-0000-000000000022', '30000000-0000-0000-0000-000000000008', '40000000-0000-0000-0000-000000000004', 'Hand-turned Wooden Rainbow Stacking Ring', 'Classic Montessori-aligned stacking toy turned on lathes using Ivary wood and turmeric lacquers.', 550.00, 'Wrightia Tinctoria Wood & Vegetable Dyes', 45, '2 days', 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000023', '30000000-0000-0000-0000-000000000008', '40000000-0000-0000-0000-000000000004', 'Channapatna Nodding Couple Dolls', 'Charming traditional bride and groom rocking figurines with weighted swivel bases.', 790.00, 'Aale Mara Softwood & Natural Lac', 28, '3 days', 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000024', '30000000-0000-0000-0000-000000000008', '40000000-0000-0000-0000-000000000004', 'Handmade Wooden Spinning Top Set (3 Pcs)', 'Zero-battery, nostalgic friction spinning tops in bright red, yellow, and forest green lac finish.', 390.00, 'Seasoned Wood & Tree Resin Lac', 50, '1 day', 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?w=800&auto=format&fit=crop&q=80'),

-- Shobha Kurup (Coir Crafts)
('50000000-0000-0000-0000-000000000025', '30000000-0000-0000-0000-000000000009', '40000000-0000-0000-0000-000000000007', 'Natural Coconut Coir Braided Welcome Mat', 'Heavy-duty mud-scraping door mat hand-woven from saline-retted golden Kerala coconut fibers.', 520.00, '100% Golden Coconut Coir', 32, '2 days', 'https://images.unsplash.com/photo-1590402494587-44b71d7772f6?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000026', '30000000-0000-0000-0000-000000000009', '40000000-0000-0000-0000-000000000007', 'Hanging Macramé Coir Plant Basket', 'Biodegradable root-aerating hanging planter that retains moisture for orchids and ferns.', 450.00, 'Handspun Coir Rope', 26, '2 days', 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000027', '30000000-0000-0000-0000-000000000009', '40000000-0000-0000-0000-000000000007', 'Coir Bristle Scrub Brush Set (Kitchen & Bath)', 'Zero-plastic, 100% compostable scrubbing brushes with upcycled rubberwood grips.', 340.00, 'Treated Coir & Waste Wood', 60, '1 day', 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?w=800&auto=format&fit=crop&q=80'),

-- Govindram Verma (Varanasi Wooden Craft)
('50000000-0000-0000-0000-000000000028', '30000000-0000-0000-0000-000000000010', '40000000-0000-0000-0000-000000000004', 'Varanasi Hand-carved Wooden Ganesha Idol', 'Hand-sculpted single-piece deity carved from fragrant white teak wood with delicate chisel details.', 1650.00, 'White Teak Wood (Shivani)', 12, '6 days', 'https://images.unsplash.com/photo-1567653418876-5bb0e566e1c2?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000029', '30000000-0000-0000-0000-000000000010', '40000000-0000-0000-0000-000000000004', 'Traditional Wooden Sindoor Box (Kumkum Dani)', 'Lathe-turned ceremonial vermillion container coated in safe red and turmeric lac gloss.', 420.00, 'Eucalyptus Wood & Herbal Lac', 30, '2 days', 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=800&auto=format&fit=crop&q=80'),
('50000000-0000-0000-0000-000000000030', '30000000-0000-0000-0000-000000000010', '40000000-0000-0000-0000-000000000008', 'Handcrafted Wooden Bead Mala & Bracelet', 'Hand-drilled polished sandalwood and rosewood prayer beads with durable silk cord.', 690.00, 'Red Sandalwood & Natural Silk', 25, '2 days', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop&q=80');

-- ----------------------------------------------------------------------------
-- 5. CRAFT HERITAGE STORIES (Deep cultural & educational background)
-- ----------------------------------------------------------------------------
INSERT INTO craft_stories (id, artisan_id, title, craft_name, region, history, materials_used, traditional_techniques, cultural_significance, manufacturing_process, image_url) VALUES
('60000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001', 'Bamboo Symphony: The Coastal Weaving Heritage of Kumta', 'Kumta Bamboo & Cane Weaving', 'Uttara Kannada, Karnataka',
'Originating centuries ago along the rain-drenched Western Ghats, coastal bamboo weaving was initially developed by indigenous Medar communities to construct fishing traps, grain silos, and household vessels. Over generations, the utility craft evolved into an exquisite art form.',
'Native Green Timber Bamboo (Bambusa bambos), Rattan Cane, organic neem oil preservative baths, and natural turmeric dye.',
'Splitting bamboo culms with custom curved machetes (Koithu), boiling in salt water to prevent borers, hand-planing ultra-thin pliable ribs, and double-cross warp twill weaving.',
'In coastal Karnataka folklore, bamboo represents resilience, flexibility, and unbroken ancestral lineage. Bamboo baskets are gifted during harvest celebrations and wedding rituals.',
'1. Bamboo Selection & Harvesting during waning moon phases. 2. Soaking & Seasoning in saline water. 3. Strip slicing into 1mm ribbon splints. 4. Interlocking tight lattice base. 5. Rim binding using split rattan cane.',
'https://images.unsplash.com/photo-1544717305-2782549b5136?w=1000&auto=format&fit=crop&q=80'),

('60000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000002', 'Sacred Geometries: The Living Lines of Mithila Paintings', 'Madhubani / Mithila Painting', 'Mithila Region, Bihar',
'Legend records that King Janaka commissioned local women artists to paint the town of Mithila for the wedding of his daughter Sita to Prince Rama. The tradition was kept strictly within family courtyards for thousands of years before being revealed to the global art world.',
'Cotton rag paper treated with cow-dung wash, bamboo twigs, fine metal nibs, soot (kajal) for line art, and pigments derived from aparajita flowers, madder root, and turmeric.',
'Fine double-line border tracing, non-overlapping geometric hatching (kachni), flat color pigment filling (bharni), and symbolic storytelling motifs.',
'Mithila art serves as a visual prayer connecting cosmic forces, nature deities, and familial prosperity. The Kohbar motif painted in bridal chambers blesses newly married couples.',
'1. Base preparation with light organic wash. 2. Freehand black outline sketching using bamboo twigs. 3. Detailed kachni hatching without rulers. 4. Layering botanical pigment fills. 5. Sun drying and ritual blessing.',
'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=1000&auto=format&fit=crop&q=80'),

('60000000-0000-0000-0000-000000000003', '30000000-0000-0000-0000-000000000003', 'Fires of Panchmura: The Eternal Bankura Terracotta Horses', 'Bankura Terracotta Craft', 'Bankura, West Bengal',
'The Malla rulers of Bengal patronized terracotta during the 16th and 17th centuries when stone was scarce. Rural potters developed monumental guardian horses with pointed ears to guard village boundary shrines against malevolent spirits.',
'High-grade silt clay collected from local riverbeds, fine sand, paddy husk, and dry sal wood fuel for low-oxygen pit kilns.',
'Hollow cylinder wheel throwing for legs, neck, and torso; hand-pinched and carved ceremonial ears and tails; applique floral medallions applied with slip water.',
'The Bankura horse is a recognized GI (Geographical Indication) emblem of Indian folk craft, embodying quiet courage, devotional surrender, and earthen endurance.',
'1. River silt levigation and kneading. 2. Wheel-throwing individual tubular components. 3. Assembling torso, neck, and stylized erect ears while leather-hard. 4. Surface incision and ornament applique. 5. Slow-burning wood kiln firing at 800°C.',
'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1000&auto=format&fit=crop&q=80'),

('60000000-0000-0000-0000-000000000004', '30000000-0000-0000-0000-000000000004', 'Moonlit Silver on Velvet Midnight: The Alchemy of Bidriware', 'Bidriware Silver Inlay', 'Bidar, Karnataka',
'Brought to Bidar in the 14th century during the Bahmani Sultanate from Shiraz, Persia, local Deccani artisans perfected the unique metallurgical process of permanently blackening cast zinc using historical soil from the ruins of Bidar Fort.',
'Cast alloy of 95% zinc and 5% copper, 99.9% pure silver wire and flat sheet, and special nitre-rich soil found exclusively in Bidar fort cellars.',
'Sand-cast hollow moulding, stylus chisel engraving (kandikari), hammer-tapping pure silver foil into carved grooves, and chemical blackening with hot soil slurry.',
'Historically commissioned as royal hookahs, betel boxes, and dagger hilts by Bahmani royalty, Bidriware represents the zenith of Indo-Persian courtly luxury.',
'1. Sand casting alloy into desired vessel shape. 2. Rubbing with copper sulphate solution for temporary darkening. 3. Freehand chisel tracing of arabesque vines. 4. Cold inlay hammering of silver wire. 5. Final boiling in fort soil mixture to produce jet-black finish.',
'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1000&auto=format&fit=crop&q=80'),

('60000000-0000-0000-0000-000000000008', '30000000-0000-0000-0000-000000000008', 'Laughter on Lathes: The Pure Forest Toys of Channapatna', 'Channapatna Lacquerware Woodcraft', 'Ramanagara, Karnataka',
'Tipu Sultan, the ruler of Mysore, invited master Persian artisans to train local craftspeople in lathe turnery over two centuries ago. The town of Channapatna earned the title "Gombegala Ooru" (Town of Toys) for its safe, round-edged non-toxic wooden playthings.',
'Aale Mara (Wrightia tinctoria or Ivory Wood), non-toxic vegetable lac derived from tree insect secretions, turmeric for yellow, indigo for blue, and kumkum for scarlet.',
'High-speed manual wood turning on spindle lathes, friction polishing with dry screw pine (Talegari) leaves, and heating natural lac sticks against spinning wood.',
'Cherished across Karnataka households, Channapatna toys symbolize innocent learning, zero plastic contamination, and harmony with sustainable deciduous forestry.',
'1. Wood cutting and seasoning for 3 months to prevent splitting. 2. Centering wood block on high-speed lathe. 3. Shaping smooth curved beads and toy parts with gouges. 4. Applying colored lacquer stick using friction heat. 5. Buffing with Talegari cactus leaf to achieve high polish.',
'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=1000&auto=format&fit=crop&q=80');

-- ----------------------------------------------------------------------------
-- 6. ORDERS & ORDER ITEMS (Simulated Order Lifecycle)
-- ----------------------------------------------------------------------------
-- 5 Sample Orders
INSERT INTO orders (id, customer_id, total_amount, address, status, payment_method, payment_status, created_at) VALUES
('70000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', 1900.00, '{"street": "42, Indiranagar 100ft Road", "city": "Bengaluru", "state": "Karnataka", "postal_code": "560038", "phone": "+91 9820011101"}', 'delivered', 'Cash on Delivery', 'paid', CURRENT_TIMESTAMP - INTERVAL '15 days'),
('70000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000002', 2400.00, '{"street": "14, Koregaon Park Lane 5", "city": "Pune", "state": "Maharashtra", "postal_code": "411001", "phone": "+91 9820011102"}', 'shipped', 'Simulated UPI', 'paid', CURRENT_TIMESTAMP - INTERVAL '4 days'),
('70000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000003', 1340.00, '{"street": "B-302, Green Glen Layout, Bellandur", "city": "Bengaluru", "state": "Karnataka", "postal_code": "560103", "phone": "+91 9820011103"}', 'processing', 'Cash on Delivery', 'pending', CURRENT_TIMESTAMP - INTERVAL '2 days'),
('70000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000004', 3800.00, '{"street": "88, Salt Lake Sector 1", "city": "Kolkata", "state": "West Bengal", "postal_code": "700064", "phone": "+91 9820011104"}', 'confirmed', 'Simulated UPI', 'paid', CURRENT_TIMESTAMP - INTERVAL '1 day'),
('70000000-0000-0000-0000-000000000005', '20000000-0000-0000-0000-000000000005', 940.00, '{"street": "7, Adyar Bridge Road", "city": "Chennai", "state": "Tamil Nadu", "postal_code": "600020", "phone": "+91 9820011105"}', 'pending', 'Cash on Delivery', 'pending', CURRENT_TIMESTAMP - INTERVAL '5 hours');

-- Order Items
INSERT INTO order_items (id, order_id, product_id, quantity, price) VALUES
('80000000-0000-0000-0000-000000000001', '70000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000001', 1, 650.00),
('80000000-0000-0000-0000-000000000002', '70000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000002', 1, 1250.00),
('80000000-0000-0000-0000-000000000003', '70000000-0000-0000-0000-000000000002', '50000000-0000-0000-0000-000000000004', 1, 2400.00),
('80000000-0000-0000-0000-000000000004', '70000000-0000-0000-0000-000000000003', '50000000-0000-0000-0000-000000000022', 1, 550.00),
('80000000-0000-0000-0000-000000000005', '70000000-0000-0000-0000-000000000003', '50000000-0000-0000-0000-000000000023', 1, 790.00),
('80000000-0000-0000-0000-000000000006', '70000000-0000-0000-0000-000000000004', '50000000-0000-0000-0000-000000000010', 1, 3800.00),
('80000000-0000-0000-0000-000000000007', '70000000-0000-0000-0000-000000000005', '50000000-0000-0000-0000-000000000025', 1, 520.00),
('80000000-0000-0000-0000-000000000008', '70000000-0000-0000-0000-000000000005', '50000000-0000-0000-0000-000000000029', 1, 420.00);

-- ----------------------------------------------------------------------------
-- 7. REVIEWS & RATINGS
-- ----------------------------------------------------------------------------
INSERT INTO reviews (id, customer_id, product_id, rating, comment, created_at) VALUES
('90000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000001', 5, 'Exceptional craftsmanship! The bamboo finish is silky smooth with zero splinters. Fits perfectly on our dining table.', CURRENT_TIMESTAMP - INTERVAL '12 days'),
('90000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000002', '50000000-0000-0000-0000-000000000002', 5, 'The light pattern this lamp casts at night is pure magic. It arrived safely packaged in eco-straw.', CURRENT_TIMESTAMP - INTERVAL '10 days'),
('90000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000003', '50000000-0000-0000-0000-000000000004', 5, 'Rukmani Devi is a true living master. You can literally smell the organic botanical pigments. A museum piece for our home.', CURRENT_TIMESTAMP - INTERVAL '8 days'),
('90000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000004', '50000000-0000-0000-0000-000000000007', 5, 'These Bankura horses have an imposing spiritual presence. Arrived intact thanks to careful paper padding.', CURRENT_TIMESTAMP - INTERVAL '5 days'),
('90000000-0000-0000-0000-000000000005', '20000000-0000-0000-0000-000000000005', '50000000-0000-0000-0000-000000000010', 5, 'The genuine silver wire gleams against the deep velvet black alloy. Truly imperial craftsmanship.', CURRENT_TIMESTAMP - INTERVAL '3 days'),
('90000000-0000-0000-0000-000000000006', '20000000-0000-0000-0000-000000000006', '50000000-0000-0000-0000-000000000022', 5, 'Bought this for my 2-year old nephew. Zero harmful chemicals, beautiful glossy colors, and so safe.', CURRENT_TIMESTAMP - INTERVAL '1 day');

-- ----------------------------------------------------------------------------
-- 8. WISHLIST ENTRIES
-- ----------------------------------------------------------------------------
INSERT INTO wishlist (id, customer_id, product_id) VALUES
('a0000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000010'),
('a0000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000001', '50000000-0000-0000-0000-000000000019'),
('a0000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000002', '50000000-0000-0000-0000-000000000007'),
('a0000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000003', '50000000-0000-0000-0000-000000000016');
