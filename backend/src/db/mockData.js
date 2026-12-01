// ============================================================================
// Local Artisan Handicraft & Market - Mock In-Memory Store
// Provides identical dataset as seedData.sql for offline demonstration & fallback
// ============================================================================

export const initialData = {
  users: [
    { id: '00000000-0000-0000-0000-000000000001', name: 'Admin Master', email: 'admin@artisanmarket.org', phone: '+91 9876543210', role: 'admin' },
    { id: '10000000-0000-0000-0000-000000000001', name: 'Rajesh Naik', email: 'rajesh.naik@artisan.org', phone: '+91 9448123451', role: 'artisan' },
    { id: '10000000-0000-0000-0000-000000000002', name: 'Rukmani Devi', email: 'rukmani.devi@artisan.org', phone: '+91 9835123452', role: 'artisan' },
    { id: '10000000-0000-0000-0000-000000000003', name: 'Balaram Prajapati', email: 'balaram.pottery@artisan.org', phone: '+91 9732123453', role: 'artisan' },
    { id: '10000000-0000-0000-0000-000000000004', name: 'Syed Ghouse Mohiuddin', email: 'ghouse.bidri@artisan.org', phone: '+91 9480123454', role: 'artisan' },
    { id: '10000000-0000-0000-0000-000000000005', name: 'Anandi Ben Patel', email: 'anandi.kutch@artisan.org', phone: '+91 9924123455', role: 'artisan' },
    { id: '10000000-0000-0000-0000-000000000006', name: 'Mohan Lal Sharma', email: 'mohan.jaipurpottery@artisan.org', phone: '+91 9414123456', role: 'artisan' },
    { id: '10000000-0000-0000-0000-000000000007', name: 'K. Narayana Rao', email: 'narayana.pochampally@artisan.org', phone: '+91 9848123457', role: 'artisan' },
    { id: '10000000-0000-0000-0000-000000000008', name: 'Syed Abdul Rahman', email: 'abdul.channapatna@artisan.org', phone: '+91 9845123458', role: 'artisan' },
    { id: '10000000-0000-0000-0000-000000000009', name: 'Shobha Kurup', email: 'shobha.coir@artisan.org', phone: '+91 9447123459', role: 'artisan' },
    { id: '10000000-0000-0000-0000-000000000010', name: 'Govindram Verma', email: 'govind.varanasi@artisan.org', phone: '+91 9450123460', role: 'artisan' },
    { id: '20000000-0000-0000-0000-000000000001', name: 'Aditi Rao', email: 'aditi.rao@gmail.com', phone: '+91 9820011101', role: 'customer' },
    { id: '20000000-0000-0000-0000-000000000002', name: 'Rohan Kulkarni', email: 'rohan.k@gmail.com', phone: '+91 9820011102', role: 'customer' }
  ],
  artisans: [
    {
      id: '30000000-0000-0000-0000-000000000001',
      user_id: '10000000-0000-0000-0000-000000000001',
      name: 'Rajesh Naik',
      profile_image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&auto=format&fit=crop&q=80',
      location: 'Kumta, Uttara Kannada',
      district: 'Uttara Kannada',
      state: 'Karnataka',
      craft_type: 'Traditional Bamboo Craft',
      experience: 18,
      description: 'Master craftsman dedicated to sustainable bamboo homeware and intricate decorative wickerwork passed through 4 generations.',
      latitude: 14.4258,
      longitude: 74.4172,
      verification_status: 'approved',
      created_at: new Date().toISOString()
    },
    {
      id: '30000000-0000-0000-0000-000000000002',
      user_id: '10000000-0000-0000-0000-000000000002',
      name: 'Rukmani Devi',
      profile_image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
      location: 'Ranti Village, Madhubani',
      district: 'Madhubani',
      state: 'Bihar',
      craft_type: 'Madhubani / Mithila Painting',
      experience: 25,
      description: 'National award recipient creating authentic Mithila paintings on handmade paper using twigs, nibs, and organic plant extracts.',
      latitude: 26.3547,
      longitude: 86.0747,
      verification_status: 'approved',
      created_at: new Date().toISOString()
    },
    {
      id: '30000000-0000-0000-0000-000000000003',
      user_id: '10000000-0000-0000-0000-000000000003',
      name: 'Balaram Prajapati',
      profile_image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
      location: 'Panchmura, Bankura',
      district: 'Bankura',
      state: 'West Bengal',
      craft_type: 'Terracotta Craft',
      experience: 22,
      description: 'Renowned terracotta sculptor famed for traditional Bankura ritual horses, temple tiles, and eco-friendly red clay tableware.',
      latitude: 23.2323,
      longitude: 87.0715,
      verification_status: 'approved',
      created_at: new Date().toISOString()
    },
    {
      id: '30000000-0000-0000-0000-000000000004',
      user_id: '10000000-0000-0000-0000-000000000004',
      name: 'Syed Ghouse Mohiuddin',
      profile_image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80',
      location: 'Old City, Bidar',
      district: 'Bidar',
      state: 'Karnataka',
      craft_type: 'Bidriware Silver Inlay',
      experience: 30,
      description: 'Custodian of 500-year-old Bahmani metal artistry, embedding pure 99.9% silver wire onto blackened zinc-copper alloys.',
      latitude: 17.9104,
      longitude: 77.5199,
      verification_status: 'approved',
      created_at: new Date().toISOString()
    },
    {
      id: '30000000-0000-0000-0000-000000000005',
      user_id: '10000000-0000-0000-0000-000000000005',
      name: 'Anandi Ben Patel',
      profile_image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80',
      location: 'Bhuj, Kutch',
      district: 'Kutch',
      state: 'Gujarat',
      craft_type: 'Kutch Rogan & Embroidery',
      experience: 19,
      description: 'Practitioner of castor-oil Rogan painting and mirrorwork textile embroidery, keeping pastoral tribal heritages thriving.',
      latitude: 23.2420,
      longitude: 69.6669,
      verification_status: 'approved',
      created_at: new Date().toISOString()
    },
    {
      id: '30000000-0000-0000-0000-000000000006',
      user_id: '10000000-0000-0000-0000-000000000006',
      name: 'Mohan Lal Sharma',
      profile_image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&auto=format&fit=crop&q=80',
      location: 'Kot Jeweler, Jaipur',
      district: 'Jaipur',
      state: 'Rajasthan',
      craft_type: 'Jaipur Blue Pottery',
      experience: 27,
      description: 'Master of clay-free quartz pottery decorated with cobalt oxides and Egyptian paste firing recipes.',
      latitude: 26.9124,
      longitude: 75.7873,
      verification_status: 'approved',
      created_at: new Date().toISOString()
    },
    {
      id: '30000000-0000-0000-0000-000000000007',
      user_id: '10000000-0000-0000-0000-000000000007',
      name: 'K. Narayana Rao',
      profile_image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&auto=format&fit=crop&q=80',
      location: 'Bhoodan Pochampally, Yadadri',
      district: 'Yadadri Bhuvanagiri',
      state: 'Telangana',
      craft_type: 'Pochampally Ikat Handloom',
      experience: 32,
      description: 'Master handloom weaver celebrated for mathematical Pagdu Bandhu warp-and-weft tie-dye geometric silk sarees.',
      latitude: 17.3456,
      longitude: 78.8152,
      verification_status: 'approved',
      created_at: new Date().toISOString()
    },
    {
      id: '30000000-0000-0000-0000-000000000008',
      user_id: '10000000-0000-0000-0000-000000000008',
      name: 'Syed Abdul Rahman',
      profile_image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&auto=format&fit=crop&q=80',
      location: 'Gombegala Ooru, Channapatna',
      district: 'Ramanagara',
      state: 'Karnataka',
      craft_type: 'Channapatna Wooden Toys',
      experience: 16,
      description: 'Creates non-toxic, safe children toys using Ivary wood (Wrightia tinctoria) and organic vegetable lacquers.',
      latitude: 12.6518,
      longitude: 77.2089,
      verification_status: 'approved',
      created_at: new Date().toISOString()
    },
    {
      id: '30000000-0000-0000-0000-000000000009',
      user_id: '10000000-0000-0000-0000-000000000009',
      name: 'Shobha Kurup',
      profile_image: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=600&auto=format&fit=crop&q=80',
      location: 'Muhamma, Alappuzha',
      district: 'Alappuzha',
      state: 'Kerala',
      craft_type: 'Eco Golden Coir Craft',
      experience: 14,
      description: 'Transforms raw coconut husk fibers into biodegradable rugs, decorative garden planters, and sculpted home decor.',
      latitude: 9.4981,
      longitude: 76.3388,
      verification_status: 'approved',
      created_at: new Date().toISOString()
    },
    {
      id: '30000000-0000-0000-0000-000000000010',
      user_id: '10000000-0000-0000-0000-000000000010',
      name: 'Govindram Verma',
      profile_image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=600&auto=format&fit=crop&q=80',
      location: 'Khojwan, Varanasi',
      district: 'Varanasi',
      state: 'Uttar Pradesh',
      craft_type: 'Varanasi Wooden Lacquerware',
      experience: 21,
      description: 'Preserves age-old wood-turning techniques carving miniature deities, educational games, and vermillion pots.',
      latitude: 25.3176,
      longitude: 82.9739,
      verification_status: 'approved',
      created_at: new Date().toISOString()
    }
  ],
  categories: [
    { id: '40000000-0000-0000-0000-000000000001', name: 'Bamboo & Cane Crafts', description: 'Eco-friendly, hand-woven bamboo baskets, lamp shades, and home decor from Western Ghats and North East India.', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Traditional_Bamboo_Basket_,_03.jpg?width=800' },
    { id: '40000000-0000-0000-0000-000000000002', name: 'Pottery & Terracotta', description: 'Hand-thrown earthen clay ceramics, Bankura horses, terracotta cookware, and Jaipur blue pottery.', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bankura_Terracotta_Horses.jpg?width=800' },
    { id: '40000000-0000-0000-0000-000000000003', name: 'Handloom & Textiles', description: 'Heritage weave sarees, ikat fabrics, Kutchi embroidered stoles, and natural dyed artisan apparel.', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pochampalli_Ikat_saree.jpg?width=800' },
    { id: '40000000-0000-0000-0000-000000000004', name: 'Wooden Crafts & Toys', description: 'GI-tagged non-toxic Channapatna lac-turnery toys, carved teak decor, and folk figurines.', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Channapatna-toys.jpg?width=800' },
    { id: '40000000-0000-0000-0000-000000000005', name: 'Traditional Paintings', description: 'Folk and tribal artworks including Madhubani, Pattachitra, Warli, and Rogan art on cloth and paper.', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Colorful_Madhubani_painting.jpg?width=800' },
    { id: '40000000-0000-0000-0000-000000000006', name: 'Metal Inlay & Bidriware', description: 'Intricate silver and brass wire inlays on blackened zinc alloys originating from historical Deccan courts.', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bidriware.jpg?width=800' },
    { id: '40000000-0000-0000-0000-000000000007', name: 'Eco-Coir & Natural Fiber', description: 'Biodegradable coconut coir table mats, jute planters, and fiber wall hangings from coastal groves.', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Coconut_Wall_clock_coir_work5.jpg?width=800' },
    { id: '40000000-0000-0000-0000-000000000008', name: 'Traditional Jewelry & Accessories', description: 'Handmade brass filigree, lac bangles, terracotta neckpieces, and seed jewelry.', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Antique_Kutch_Embroidery.jpg?width=800' }
  ],
  products: [
    // Rajesh Naik (Bamboo - Kumta, Karnataka)
    { id: '50000000-0000-0000-0000-000000000001', artisan_id: '30000000-0000-0000-0000-000000000001', category_id: '40000000-0000-0000-0000-000000000001', name: 'Kumta Handwoven Bamboo Tokri (Fruit Basket)', description: 'Traditional coastal Karnataka bamboo lattice tokri hand-split by Medar artisans using seasoned Western Ghats bamboo and neem-oil preservation.', price: 650.00, material: 'Seasoned Forest Bamboo & Cane', stock: 24, production_time: '3 days', craft_type: 'Traditional Bamboo Craft', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Traditional_Bamboo_Basket_,_03.jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000002', artisan_id: '30000000-0000-0000-0000-000000000001', category_id: '40000000-0000-0000-0000-000000000001', name: 'Artisan Bamboo & Cane Chhatri Lamp Shade', description: 'Bell-shaped handwoven bamboo pendant lamp shade featuring double-cross warp twill weaving that casts warm geometric patterns.', price: 1250.00, material: 'Fine Rattan Cane & Bamboo Strips', stock: 15, production_time: '5 days', craft_type: 'Traditional Bamboo Craft', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Traditional_bamboo_basket_(Himachal_Pradesh),4.jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000003', artisan_id: '30000000-0000-0000-0000-000000000001', category_id: '40000000-0000-0000-0000-000000000001', name: 'Handcrafted Bamboo Storage Dalya Set (2 Pcs)', description: 'Nested pair of smoked bamboo grain and dry-fruit storage baskets bound with split rattan cane rims.', price: 780.00, material: 'Smoked Bamboo & Rattan Cane', stock: 40, production_time: '3 days', craft_type: 'Traditional Bamboo Craft', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Inside_of_a_big_and_small_bamboo_basket.jpg?width=800', created_at: new Date().toISOString() },

    // Rukmani Devi (Madhubani - Bihar)
    { id: '50000000-0000-0000-0000-000000000004', artisan_id: '30000000-0000-0000-0000-000000000002', category_id: '40000000-0000-0000-0000-000000000005', name: 'Tree of Life Kohbar Madhubani Painting', description: 'GI-tagged Mithila painting on handmade cotton rag paper using bamboo nibs, kajal ink, and natural turmeric, indigo, and palash pigments.', price: 2400.00, material: 'Handmade Khadi Paper & Natural Dyes', stock: 8, production_time: '7 days', craft_type: 'Madhubani / Mithila Painting', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Colorful_Madhubani_painting.jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000005', artisan_id: '30000000-0000-0000-0000-000000000002', category_id: '40000000-0000-0000-0000-000000000005', name: 'Mithila Kachni & Bharni Folk Wall Art', description: 'Hand-drawn Mithila storytelling artwork featuring traditional double-line borders, fine kachni hatching, and auspicious lotus motifs.', price: 1850.00, material: 'Cow-dung Washed Handmade Paper & Mineral Pigments', stock: 12, production_time: '5 days', craft_type: 'Madhubani / Mithila Painting', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Madhubani_painting.jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000006', artisan_id: '30000000-0000-0000-0000-000000000002', category_id: '40000000-0000-0000-0000-000000000005', name: 'Mithila Peacock & Fish Bookmark Folio (Set of 5)', description: 'Collector set of 5 hand-painted Mithila motifs symbolizing prosperity and harmony, crafted on thick cotton rag paper.', price: 450.00, material: 'Handmade Cotton Rag Paper & Botanical Inks', stock: 30, production_time: '2 days', craft_type: 'Madhubani / Mithila Painting', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Colorful_Madhubani_painting.jpg?width=800', created_at: new Date().toISOString() },

    // Balaram Prajapati (Terracotta - Bankura, West Bengal)
    { id: '50000000-0000-0000-0000-000000000007', artisan_id: '30000000-0000-0000-0000-000000000003', category_id: '40000000-0000-0000-0000-000000000002', name: 'GI-Tagged Panchmura Bankura Terracotta Horse Pair', description: 'Iconic erect-eared Bankura ritual horses from Panchmura village, hollow-thrown on a potter’s wheel and fired in wood-burning pit kilns.', price: 1800.00, material: 'Bankura Alluvial Terracotta Clay', stock: 10, production_time: '6 days', craft_type: 'Terracotta Craft', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bankura_Terracotta_Horses.jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000008', artisan_id: '30000000-0000-0000-0000-000000000003', category_id: '40000000-0000-0000-0000-000000000002', name: 'Panchmura Earthen Terracotta Handi with Lid', description: 'Slow-cooked red clay handi that naturally balances pH and infuses traditional Indian curries and biryanis with an earthy aroma.', price: 890.00, material: 'Lead-free Red Earthenware Clay', stock: 25, production_time: '3 days', craft_type: 'Terracotta Craft', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bankura_Terracotta_Horses.jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000009', artisan_id: '30000000-0000-0000-0000-000000000003', category_id: '40000000-0000-0000-0000-000000000002', name: 'Bankura Terracotta Temple Bell Windchime', description: 'Hand-carved acoustic clay bells strung with natural jute twine and adorned with traditional Bengali folk engravings.', price: 750.00, material: 'Fired Terracotta & Jute Twine', stock: 18, production_time: '3 days', craft_type: 'Terracotta Craft', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bankura_Terracotta_Horses.jpg?width=800', created_at: new Date().toISOString() },

    // Syed Ghouse (Bidriware - Bidar, Karnataka)
    { id: '50000000-0000-0000-0000-000000000010', artisan_id: '30000000-0000-0000-0000-000000000004', category_id: '40000000-0000-0000-0000-000000000006', name: 'Bidriware Pure Silver Inlay Surahi Vase', description: 'GI-tagged Bidar metalcraft vase cast in zinc-copper alloy, inlaid with 99.9% pure silver Phool-Jhar floral motifs and blackened in Bidar Fort soil.', price: 3800.00, material: 'Zinc-Copper Alloy & 99.9% Pure Silver', stock: 6, production_time: '12 days', craft_type: 'Bidriware Silver Inlay', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bidriware.jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000011', artisan_id: '30000000-0000-0000-0000-000000000004', category_id: '40000000-0000-0000-0000-000000000006', name: 'Bidri Tehnishan Silver Inlay Paan Box', description: 'Heirloom Deccan-style keepsake and jewelry box featuring deep-cut silver sheet inlay and velvet-black oxidized patina.', price: 2450.00, material: 'Blackened Bidri Alloy & Pure Silver Foil', stock: 14, production_time: '7 days', craft_type: 'Bidriware Silver Inlay', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bidri_art_work_(5).jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000012', artisan_id: '30000000-0000-0000-0000-000000000004', category_id: '40000000-0000-0000-0000-000000000006', name: 'Ashrafi Star-Patterned Bidriware Coaster Pair', description: 'Hand-chiseled Bidar coasters inlaid with fine silver wire in classic Bahmani starburst geometry.', price: 1950.00, material: 'Bidri Metal & Fine Silver Wire', stock: 9, production_time: '6 days', craft_type: 'Bidriware Silver Inlay', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bidriware.jpg?width=800', created_at: new Date().toISOString() },

    // Anandi Patel (Kutch Embroidery - Bhuj, Gujarat)
    { id: '50000000-0000-0000-0000-000000000013', artisan_id: '30000000-0000-0000-0000-000000000005', category_id: '40000000-0000-0000-0000-000000000003', name: 'Bhuj Rabari Shisha Mirrorwork Dupatta', description: 'Hand-embroidered Kutchi stole stitched by Bhuj artisans with genuine hand-cut glass mirrors (abhla) and vibrant silk chain-stitch motifs.', price: 2800.00, material: 'Handspun Kala Cotton & Glass Mirrors', stock: 11, production_time: '14 days', craft_type: 'Kutch Rogan & Embroidery', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Antique_Kutch_Embroidery.jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000014', artisan_id: '30000000-0000-0000-0000-000000000005', category_id: '40000000-0000-0000-0000-000000000003', name: 'Kutch Ahir Embroidered Wall Toran & Tapestry', description: 'Traditional Gujarati doorway tapestry showcasing geometric Ahir needlework, cotton tassels, and reflective shisha work.', price: 1750.00, material: 'Dyed Cotton Canvas, Silk Thread & Mirrors', stock: 10, production_time: '8 days', craft_type: 'Kutch Rogan & Embroidery', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Embroidered_hanging,_Kutch_(western_India.jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000015', artisan_id: '30000000-0000-0000-0000-000000000005', category_id: '40000000-0000-0000-0000-000000000003', name: 'Kutch Patchwork Banjara Tote Bag', description: 'Artisan shoulder bag crafted from vintage Kutchi embroidered textile panels, braided cotton straps, and brass ghungroo bells.', price: 1150.00, material: 'Upcycled Kutchi Cotton & Brass Bells', stock: 22, production_time: '4 days', craft_type: 'Kutch Rogan & Embroidery', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Antique_Kutch_Embroidery.jpg?width=800', created_at: new Date().toISOString() },

    // Mohan Lal Sharma (Jaipur Blue Pottery - Rajasthan)
    { id: '50000000-0000-0000-0000-000000000016', artisan_id: '30000000-0000-0000-0000-000000000006', category_id: '40000000-0000-0000-0000-000000000002', name: 'Jaipur Blue Pottery Floral Wall Plate (10")', description: 'GI-tagged clay-free Jaipur blue pottery crafted from quartz stone powder, multani mitti, and cobalt oxide hand-painted in Mughal arabesques.', price: 1600.00, material: 'Quartz Powder, Glass Cullet & Natural Gum', stock: 15, production_time: '5 days', craft_type: 'Jaipur Blue Pottery', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Blue_pottery_from_Jaipur.jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000017', artisan_id: '30000000-0000-0000-0000-000000000006', category_id: '40000000-0000-0000-0000-000000000002', name: 'Jaipur Blue Pottery Hand-Glazed Planter & Vase Set', description: 'Turquoise and cobalt glazed quartz-ceramic vessels that resist cracking and brighten indoor living spaces.', price: 1350.00, material: 'Glazed Quartz Ceramic Paste', stock: 20, production_time: '4 days', craft_type: 'Jaipur Blue Pottery', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Blue_Pottery_Jaipur_Collection.jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000018', artisan_id: '30000000-0000-0000-0000-000000000006', category_id: '40000000-0000-0000-0000-000000000002', name: 'Jaipur Blue Pottery Ceramic Door Knobs (Set of 4)', description: 'Hand-painted Rajasthani floral ceramic cabinet pulls fitted with antique brass backplates and screws.', price: 680.00, material: 'Quartzite Paste & Brass Hardware', stock: 35, production_time: '2 days', craft_type: 'Jaipur Blue Pottery', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Blue_pottery_from_Jaipur.jpg?width=800', created_at: new Date().toISOString() },

    // K. Narayana Rao (Pochampally Ikat - Telangana)
    { id: '50000000-0000-0000-0000-000000000019', artisan_id: '30000000-0000-0000-0000-000000000007', category_id: '40000000-0000-0000-0000-000000000003', name: 'GI-Certified Pochampally Double Ikat Silk Saree', description: 'Authentic Bhoodan Pochampally patola-weave saree with razor-sharp geometric diamond motifs resist-dyed before weaving on pit looms.', price: 6800.00, material: '100% Pure Mulberry Silk', stock: 5, production_time: '21 days', craft_type: 'Pochampally Ikat Handloom', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pochampalli_Ikat_saree.jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000020', artisan_id: '30000000-0000-0000-0000-000000000007', category_id: '40000000-0000-0000-0000-000000000003', name: 'Pochampally Handloom Silk-Cotton Festive Saree', description: 'Breathable Telangana handloom saree woven in contrasting crimson and gold ikat borders with natural madder dye.', price: 4200.00, material: 'Mulberry Silk & Combed Cotton', stock: 12, production_time: '12 days', craft_type: 'Pochampally Ikat Handloom', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pochampally_fancy_silk_sareesIMG_0317.JPG?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000021', artisan_id: '30000000-0000-0000-0000-000000000007', category_id: '40000000-0000-0000-0000-000000000003', name: 'Pochampally Ikat Handloom Table Runner & Stole', description: 'Hand-dyed indigo and terracotta ikat weave runner crafted on traditional wooden pit looms in Nalgonda.', price: 1350.00, material: 'Organic Handloom Cotton', stock: 25, production_time: '4 days', craft_type: 'Pochampally Ikat Handloom', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pochampalli_Ikat_saree.jpg?width=800', created_at: new Date().toISOString() },

    // Syed Abdul Rahman (Channapatna Toys - Karnataka)
    { id: '50000000-0000-0000-0000-000000000022', artisan_id: '30000000-0000-0000-0000-000000000008', category_id: '40000000-0000-0000-0000-000000000004', name: 'GI-Tagged Channapatna Wooden Toy Gift Set', description: 'Non-toxic Aale Mara (ivory wood) toys hand-turned on lathes and polished with natural vegetable lac, turmeric, and indigo dyes.', price: 950.00, material: 'Wrightia Tinctoria Wood & Vegetable Lac', stock: 45, production_time: '3 days', craft_type: 'Channapatna Wooden Toys', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Channapatna-toys.jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000023', artisan_id: '30000000-0000-0000-0000-000000000008', category_id: '40000000-0000-0000-0000-000000000004', name: 'Channapatna Lacquered Dolls & Figurines Pair', description: 'Traditional Karnataka lathe-turned couple figurines buffed with dry screw-pine leaves for a glass-smooth organic sheen.', price: 790.00, material: 'Aale Mara Softwood & Natural Lac', stock: 28, production_time: '3 days', craft_type: 'Channapatna Wooden Toys', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Finished_Channapatna_toys.jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000024', artisan_id: '30000000-0000-0000-0000-000000000008', category_id: '40000000-0000-0000-0000-000000000004', name: 'Channapatna Wooden Spinning Top (Lattu) Set (3 Pcs)', description: 'Classic Indian wooden spinning tops finished in vibrant kumkum red, turmeric yellow, and forest green lac.', price: 390.00, material: 'Seasoned Ivory Wood & Tree Resin Lac', stock: 50, production_time: '1 day', craft_type: 'Channapatna Wooden Toys', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Channapatna_artist_coloring_toy.jpg?width=800', created_at: new Date().toISOString() },

    // Shobha Kurup (Coir Crafts - Alappuzha, Kerala)
    { id: '50000000-0000-0000-0000-000000000025', artisan_id: '30000000-0000-0000-0000-000000000009', category_id: '40000000-0000-0000-0000-000000000007', name: 'Alappuzha Hand-Braided Coir & Coconut Shell Wall Clock', description: 'Eco-friendly coastal Kerala craft combining braided golden coconut coir rope and polished coconut shell inlay.', price: 920.00, material: 'Golden Kerala Coir & Coconut Shell', stock: 32, production_time: '3 days', craft_type: 'Eco Golden Coir Craft', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Coconut_Wall_clock_coir_work5.jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000026', artisan_id: '30000000-0000-0000-0000-000000000009', category_id: '40000000-0000-0000-0000-000000000007', name: 'Artisan Coconut Shell & Coir Table Lampshade', description: 'Hand-carved coconut shell shade accented with natural coir cord, casting warm ambient light for study or living rooms.', price: 1150.00, material: 'Polished Coconut Shell & Coir Twine', stock: 26, production_time: '4 days', craft_type: 'Eco Golden Coir Craft', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sanchez-Mira_coconut_shells_lampshade_coir_work5.jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000027', artisan_id: '30000000-0000-0000-0000-000000000009', category_id: '40000000-0000-0000-0000-000000000007', name: 'Kerala Golden Coir Braided Door Mat & Planter Set', description: 'Biodegradable saline-retted coconut fiber welcome mat paired with a moisture-retaining coir hanging basket.', price: 640.00, material: '100% Natural Coconut Coir', stock: 60, production_time: '2 days', craft_type: 'Eco Golden Coir Craft', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Coconut_Wall_clock_coir_work5.jpg?width=800', created_at: new Date().toISOString() },

    // Govindram Verma (Varanasi Wooden Craft - Uttar Pradesh)
    { id: '50000000-0000-0000-0000-000000000028', artisan_id: '30000000-0000-0000-0000-000000000010', category_id: '40000000-0000-0000-0000-000000000004', name: 'Varanasi Hand-Carved Wooden Ganesha Idol', description: 'GI-tagged Kashi wooden sculpture hand-carved from fragrant white teak (Shivani) wood with fine traditional chisel detailing.', price: 1650.00, material: 'White Teak Wood (Shivani)', stock: 12, production_time: '6 days', craft_type: 'Varanasi Wooden Lacquerware', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Wooden_Ganesha_01.jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000029', artisan_id: '30000000-0000-0000-0000-000000000010', category_id: '40000000-0000-0000-0000-000000000004', name: 'Kashi Lacquered Wooden Sindoor Box (Kumkum Dani)', description: 'Lathe-turned ceremonial vermillion container from Khojwan, Varanasi, finished in natural crimson and turmeric lac.', price: 420.00, material: 'Seasoned Wood & Herbal Lac', stock: 30, production_time: '2 days', craft_type: 'Varanasi Wooden Lacquerware', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Finished_Channapatna_toys.jpg?width=800', created_at: new Date().toISOString() },
    { id: '50000000-0000-0000-0000-000000000030', artisan_id: '30000000-0000-0000-0000-000000000010', category_id: '40000000-0000-0000-0000-000000000008', name: 'Varanasi Hand-Carved Wooden Miniature Temple Shrine', description: 'Intricately turned and carved Kashi wooden home altar piece finished with natural beeswax and herbal polish.', price: 1290.00, material: 'Seasoned White Teak & Natural Beeswax', stock: 15, production_time: '5 days', craft_type: 'Varanasi Wooden Lacquerware', image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Wooden_Ganesha_01.jpg?width=800', created_at: new Date().toISOString() }
  ],
  craft_stories: [
    {
      id: '60000000-0000-0000-0000-000000000001',
      artisan_id: '30000000-0000-0000-0000-000000000001',
      title: 'Bamboo Symphony: The Coastal Weaving Heritage of Kumta',
      craft_name: 'Kumta Bamboo & Cane Weaving',
      region: 'Uttara Kannada, Karnataka',
      history: 'Originating centuries ago along the rain-drenched Western Ghats, coastal bamboo weaving was initially developed by indigenous Medar communities to construct fishing traps, grain silos, and household vessels. Over generations, the utility craft evolved into an exquisite art form.',
      materials_used: 'Native Green Timber Bamboo (Bambusa bambos), Rattan Cane, organic neem oil preservative baths, and natural turmeric dye.',
      traditional_techniques: 'Splitting bamboo culms with custom curved machetes (Koithu), boiling in salt water to prevent borers, hand-planing ultra-thin pliable ribs, and double-cross warp twill weaving.',
      cultural_significance: 'In coastal Karnataka folklore, bamboo represents resilience, flexibility, and unbroken ancestral lineage. Bamboo baskets are gifted during harvest celebrations and wedding rituals.',
      manufacturing_process: '1. Bamboo Selection & Harvesting during waning moon phases. 2. Soaking & Seasoning in saline water. 3. Strip slicing into 1mm ribbon splints. 4. Interlocking tight lattice base. 5. Rim binding using split rattan cane.',
      image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Traditional_Bamboo_Basket_,_03.jpg?width=800'
    },
    {
      id: '60000000-0000-0000-0000-000000000002',
      artisan_id: '30000000-0000-0000-0000-000000000002',
      title: 'Sacred Geometries: The Living Lines of Mithila Paintings',
      craft_name: 'Madhubani / Mithila Painting',
      region: 'Mithila Region, Bihar',
      history: 'Legend records that King Janaka commissioned local women artists to paint the town of Mithila for the wedding of his daughter Sita to Prince Rama. The tradition was kept strictly within family courtyards for thousands of years before being revealed to the global art world.',
      materials_used: 'Cotton rag paper treated with cow-dung wash, bamboo twigs, fine metal nibs, soot (kajal) for line art, and pigments derived from aparajita flowers, madder root, and turmeric.',
      traditional_techniques: 'Fine double-line border tracing, non-overlapping geometric hatching (kachni), flat color pigment filling (bharni), and symbolic storytelling motifs.',
      cultural_significance: 'Mithila art serves as a visual prayer connecting cosmic forces, nature deities, and familial prosperity. The Kohbar motif painted in bridal chambers blesses newly married couples.',
      manufacturing_process: '1. Base preparation with light organic wash. 2. Freehand black outline sketching using bamboo twigs. 3. Detailed kachni hatching without rulers. 4. Layering botanical pigment fills. 5. Sun drying and ritual blessing.',
      image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Colorful_Madhubani_painting.jpg?width=800'
    },
    {
      id: '60000000-0000-0000-0000-000000000003',
      artisan_id: '30000000-0000-0000-0000-000000000003',
      title: 'Fires of Panchmura: The Eternal Bankura Terracotta Horses',
      craft_name: 'Bankura Terracotta Craft',
      region: 'Bankura, West Bengal',
      history: 'The Malla rulers of Bengal patronized terracotta during the 16th and 17th centuries when stone was scarce. Rural potters developed monumental guardian horses with pointed ears to guard village boundary shrines against malevolent spirits.',
      materials_used: 'High-grade silt clay collected from local riverbeds, fine sand, paddy husk, and dry sal wood fuel for low-oxygen pit kilns.',
      traditional_techniques: 'Hollow cylinder wheel throwing for legs, neck, and torso; hand-pinched and carved ceremonial ears and tails; applique floral medallions applied with slip water.',
      cultural_significance: 'The Bankura horse is a recognized GI (Geographical Indication) emblem of Indian folk craft, embodying quiet courage, devotional surrender, and earthen endurance.',
      manufacturing_process: '1. River silt levigation and kneading. 2. Wheel-throwing individual tubular components. 3. Assembling torso, neck, and stylized erect ears while leather-hard. 4. Surface incision and ornament applique. 5. Slow-burning wood kiln firing at 800°C.',
      image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bankura_Terracotta_Horses.jpg?width=800'
    },
    {
      id: '60000000-0000-0000-0000-000000000004',
      artisan_id: '30000000-0000-0000-0000-000000000004',
      title: 'Moonlit Silver on Velvet Midnight: The Alchemy of Bidriware',
      craft_name: 'Bidriware Silver Inlay',
      region: 'Bidar, Karnataka',
      history: 'Brought to Bidar in the 14th century during the Bahmani Sultanate from Shiraz, Persia, local Deccani artisans perfected the unique metallurgical process of permanently blackening cast zinc using historical soil from the ruins of Bidar Fort.',
      materials_used: 'Cast alloy of 95% zinc and 5% copper, 99.9% pure silver wire and flat sheet, and special nitre-rich soil found exclusively in Bidar fort cellars.',
      traditional_techniques: 'Sand-cast hollow moulding, stylus chisel engraving (kandikari), hammer-tapping pure silver foil into carved grooves, and chemical blackening with hot soil slurry.',
      cultural_significance: 'Historically commissioned as royal hookahs, betel boxes, and dagger hilts by Bahmani royalty, Bidriware represents the zenith of Indo-Persian courtly luxury.',
      manufacturing_process: '1. Sand casting alloy into desired vessel shape. 2. Rubbing with copper sulphate solution for temporary darkening. 3. Freehand chisel tracing of arabesque vines. 4. Cold inlay hammering of silver wire. 5. Final boiling in fort soil mixture to produce jet-black finish.',
      image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bidriware.jpg?width=800'
    },
    {
      id: '60000000-0000-0000-0000-000000000008',
      artisan_id: '30000000-0000-0000-0000-000000000008',
      title: 'Laughter on Lathes: The Pure Forest Toys of Channapatna',
      craft_name: 'Channapatna Lacquerware Woodcraft',
      region: 'Ramanagara, Karnataka',
      history: 'Tipu Sultan, the ruler of Mysore, invited master Persian artisans to train local craftspeople in lathe turnery over two centuries ago. The town of Channapatna earned the title "Gombegala Ooru" (Town of Toys) for its safe, round-edged non-toxic wooden playthings.',
      materials_used: 'Aale Mara (Wrightia tinctoria or Ivory Wood), non-toxic vegetable lac derived from tree insect secretions, turmeric for yellow, indigo for blue, and kumkum for scarlet.',
      traditional_techniques: 'High-speed manual wood turning on spindle lathes, friction polishing with dry screw pine (Talegari) leaves, and heating natural lac sticks against spinning wood.',
      cultural_significance: 'Cherished across Karnataka households, Channapatna toys symbolize innocent learning, zero plastic contamination, and harmony with sustainable deciduous forestry.',
      manufacturing_process: '1. Wood cutting and seasoning for 3 months to prevent splitting. 2. Centering wood block on high-speed lathe. 3. Shaping smooth curved beads and toy parts with gouges. 4. Applying colored lacquer stick using friction heat. 5. Buffing with Talegari cactus leaf to achieve high polish.',
      image_url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Channapatna-toys.jpg?width=800'
    }
  ],
  orders: [
    {
      id: '70000000-0000-0000-0000-000000000001',
      customer_id: '20000000-0000-0000-0000-000000000001',
      total_amount: 1900.00,
      address: { street: '42, Indiranagar 100ft Road', city: 'Bengaluru', state: 'Karnataka', postal_code: '560038', phone: '+91 9820011101' },
      status: 'delivered',
      payment_method: 'Cash on Delivery',
      payment_status: 'paid',
      items: [
        { product_id: '50000000-0000-0000-0000-000000000001', name: 'Handwoven Bamboo Fruit Basket', quantity: 1, price: 650.00 },
        { product_id: '50000000-0000-0000-0000-000000000002', name: 'Artisan Bamboo Pendant Lamp Shade', quantity: 1, price: 1250.00 }
      ],
      created_at: new Date(Date.now() - 15 * 86400000).toISOString()
    },
    {
      id: '70000000-0000-0000-0000-000000000002',
      customer_id: '20000000-0000-0000-0000-000000000002',
      total_amount: 2400.00,
      address: { street: '14, Koregaon Park Lane 5', city: 'Pune', state: 'Maharashtra', postal_code: '411001', phone: '+91 9820011102' },
      status: 'shipped',
      payment_method: 'Simulated UPI',
      payment_status: 'paid',
      items: [
        { product_id: '50000000-0000-0000-0000-000000000004', name: 'Tree of Life Madhubani Painting', quantity: 1, price: 2400.00 }
      ],
      created_at: new Date(Date.now() - 4 * 86400000).toISOString()
    }
  ],
  reviews: [
    {
      id: '90000000-0000-0000-0000-000000000001',
      customer_id: '20000000-0000-0000-0000-000000000001',
      customer_name: 'Aditi Rao',
      product_id: '50000000-0000-0000-0000-000000000001',
      rating: 5,
      comment: 'Exceptional craftsmanship! The bamboo finish is silky smooth with zero splinters. Fits perfectly on our dining table.',
      created_at: new Date(Date.now() - 12 * 86400000).toISOString()
    },
    {
      id: '90000000-0000-0000-0000-000000000002',
      customer_id: '20000000-0000-0000-0000-000000000002',
      customer_name: 'Rohan Kulkarni',
      product_id: '50000000-0000-0000-0000-000000000002',
      rating: 5,
      comment: 'The light pattern this lamp casts at night is pure magic. It arrived safely packaged in eco-straw.',
      created_at: new Date(Date.now() - 10 * 86400000).toISOString()
    },
    {
      id: '90000000-0000-0000-0000-000000000003',
      customer_id: '20000000-0000-0000-0000-000000000001',
      customer_name: 'Aditi Rao',
      product_id: '50000000-0000-0000-0000-000000000004',
      rating: 5,
      comment: 'Rukmani Devi is a true living master. You can literally smell the organic botanical pigments. A museum piece for our home.',
      created_at: new Date(Date.now() - 8 * 86400000).toISOString()
    }
  ],
  wishlist: [
    { id: 'a0000000-0000-0000-0000-000000000001', customer_id: '20000000-0000-0000-0000-000000000001', product_id: '50000000-0000-0000-0000-000000000010' },
    { id: 'a0000000-0000-0000-0000-000000000001', customer_id: '20000000-0000-0000-0000-000000000001', product_id: '50000000-0000-0000-0000-000000000019' }
  ]
};
