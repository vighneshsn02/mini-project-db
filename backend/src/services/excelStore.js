// ============================================================================
// Excel Data Persistence & Live-Sync Service
// Stores all application data (users, artisans, categories, products, stories,
// orders, reviews, wishlist, and consolidated images) in an Excel (.xlsx) file.
// Supports editing/adding records directly in Excel with automatic live reload.
// ============================================================================

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import XLSX from 'xlsx';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const EXCEL_FILE_PATH = process.env.EXCEL_DATA_FILE
  ? path.resolve(process.env.EXCEL_DATA_FILE)
  : path.resolve(__dirname, '../../../artisan_market_data.xlsx');

let lastWriteTimestamp = 0;
let isSaving = false;

const str = (val, fallback = '') => {
  if (val === undefined || val === null) return fallback;
  return String(val).trim();
};

const num = (val, fallback = 0) => {
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
};

const safeJsonParse = (val, fallback) => {
  if (!val) return fallback;
  if (typeof val === 'object') return val;
  try {
    return JSON.parse(String(val));
  } catch {
    return fallback;
  }
};

// Build consolidated images index from all image-bearing entities
export const buildImagesIndex = (store) => {
  const images = [];

  for (const a of store.artisans || []) {
    if (a.profile_image) {
      images.push({
        entity_type: 'artisan',
        entity_id: a.id,
        entity_name: a.name,
        image_field: 'profile_image',
        image_url: a.profile_image
      });
    }
  }

  for (const c of store.categories || []) {
    if (c.image) {
      images.push({
        entity_type: 'category',
        entity_id: c.id,
        entity_name: c.name,
        image_field: 'image',
        image_url: c.image
      });
    }
  }

  for (const p of store.products || []) {
    if (p.image_url) {
      images.push({
        entity_type: 'product',
        entity_id: p.id,
        entity_name: p.name,
        image_field: 'image_url',
        image_url: p.image_url
      });
    }
  }

  for (const s of store.craft_stories || []) {
    if (s.image_url) {
      images.push({
        entity_type: 'craft_story',
        entity_id: s.id,
        entity_name: s.title,
        image_field: 'image_url',
        image_url: s.image_url
      });
    }
  }

  return images;
};

const setSheetColumnsWidth = (ws, rows) => {
  if (!rows || rows.length === 0) return;
  const keys = Object.keys(rows[0]);
  ws['!cols'] = keys.map((key) => {
    const maxLen = Math.max(
      key.length,
      ...rows.map((r) => String(r[key] ?? '').slice(0, 60).length)
    );
    return { wch: Math.min(Math.max(maxLen + 2, 12), 62) };
  });
};

const appendSheet = (wb, name, rows, fallbackHeaders = []) => {
  const data = rows.length > 0 ? rows : [Object.fromEntries(fallbackHeaders.map((h) => [h, '']))];
  const ws = XLSX.utils.json_to_sheet(data);
  if (rows.length === 0 && fallbackHeaders.length > 0) {
    // Keep only header row when empty
    XLSX.utils.sheet_add_aoa(ws, [fallbackHeaders], { origin: 'A1' });
    ws['!ref'] = XLSX.utils.encode_range({
      s: { r: 0, c: 0 },
      e: { r: 0, c: fallbackHeaders.length - 1 }
    });
  }
  setSheetColumnsWidth(ws, data);
  XLSX.utils.book_append_sheet(wb, ws, name);
};

// Write entire store to the Excel workbook
export const saveToExcel = (store) => {
  if (isSaving) return false;
  isSaving = true;
  try {
    const wb = XLSX.utils.book_new();

    const usersRows = (store.users || []).map((u) => ({
      id: u.id || '',
      name: u.name || '',
      email: u.email || '',
      phone: u.phone || '',
      role: u.role || 'customer',
      password: u.password || '',
      created_at: u.created_at || ''
    }));

    const artisansRows = (store.artisans || []).map((a) => ({
      id: a.id || '',
      user_id: a.user_id || '',
      name: a.name || '',
      profile_image: a.profile_image || '',
      location: a.location || '',
      district: a.district || '',
      state: a.state || '',
      craft_type: a.craft_type || '',
      experience: a.experience ?? 1,
      description: a.description || '',
      latitude: a.latitude ?? 14.4258,
      longitude: a.longitude ?? 74.4172,
      verification_status: a.verification_status || 'approved',
      created_at: a.created_at || '',
      updated_at: a.updated_at || ''
    }));

    const categoriesRows = (store.categories || []).map((c) => ({
      id: c.id || '',
      name: c.name || '',
      description: c.description || '',
      image: c.image || ''
    }));

    const productsRows = (store.products || []).map((p) => ({
      id: p.id || '',
      artisan_id: p.artisan_id || '',
      category_id: p.category_id || '',
      name: p.name || '',
      description: p.description || '',
      price: p.price ?? 0,
      material: p.material || '',
      stock: p.stock ?? 0,
      production_time: p.production_time || '3-5 days',
      craft_type: p.craft_type || '',
      image_url: p.image_url || '',
      created_at: p.created_at || '',
      updated_at: p.updated_at || ''
    }));

    const storiesRows = (store.craft_stories || []).map((s) => ({
      id: s.id || '',
      artisan_id: s.artisan_id || '',
      title: s.title || '',
      craft_name: s.craft_name || '',
      region: s.region || '',
      history: s.history || '',
      materials_used: s.materials_used || '',
      traditional_techniques: s.traditional_techniques || '',
      cultural_significance: s.cultural_significance || '',
      manufacturing_process: s.manufacturing_process || '',
      image_url: s.image_url || '',
      created_at: s.created_at || '',
      updated_at: s.updated_at || ''
    }));

    const ordersRows = (store.orders || []).map((o) => ({
      id: o.id || '',
      customer_id: o.customer_id || '',
      total_amount: o.total_amount ?? 0,
      address_json: JSON.stringify(o.address || {}),
      status: o.status || 'pending',
      payment_method: o.payment_method || 'Cash on Delivery',
      payment_status: o.payment_status || 'pending',
      items_json: JSON.stringify(o.items || []),
      created_at: o.created_at || '',
      updated_at: o.updated_at || ''
    }));

    const reviewsRows = (store.reviews || []).map((r) => ({
      id: r.id || '',
      customer_id: r.customer_id || '',
      customer_name: r.customer_name || '',
      product_id: r.product_id || '',
      rating: r.rating ?? 5,
      comment: r.comment || '',
      created_at: r.created_at || ''
    }));

    const wishlistRows = (store.wishlist || []).map((w) => ({
      id: w.id || '',
      customer_id: w.customer_id || '',
      product_id: w.product_id || ''
    }));

    const imagesRows = buildImagesIndex(store);

    const guideRows = [
      {
        Topic: 'Adding a New User',
        Instructions:
          'Go to the "users" sheet and add a new row. Fill in name, email, phone, role (customer | artisan | admin), and password (plain text or bcrypt hash; leave blank for demo password "Password123!"). Leave "id" blank to auto-generate a UUID.'
      },
      {
        Topic: 'Adding an Artisan User',
        Instructions:
          'Set role="artisan" in the "users" sheet. You can also add their detailed workshop row in the "artisans" sheet (matching user_id), or leave it to auto-create a default artisan profile on reload.'
      },
      {
        Topic: 'Editing Users, Artisans, Products, or Images',
        Instructions:
          'Edit any cell in "users", "artisans", "categories", "products", or "craft_stories" and save this Excel file. If the backend server is running, it automatically reloads changes within 1 second.'
      },
      {
        Topic: 'Images Sheet',
        Instructions:
          'The "images" sheet lists every image URL across artisans, categories, products, and craft_stories. Update image URLs in their respective entity sheets (profile_image, image, image_url); "images" stays synced automatically.'
      }
    ];

    appendSheet(wb, 'users', usersRows, ['id', 'name', 'email', 'phone', 'role', 'password', 'created_at']);
    appendSheet(wb, 'artisans', artisansRows, ['id', 'user_id', 'name', 'profile_image', 'location', 'district', 'state', 'craft_type', 'experience', 'description', 'latitude', 'longitude', 'verification_status', 'created_at', 'updated_at']);
    appendSheet(wb, 'categories', categoriesRows, ['id', 'name', 'description', 'image']);
    appendSheet(wb, 'products', productsRows, ['id', 'artisan_id', 'category_id', 'name', 'description', 'price', 'material', 'stock', 'production_time', 'craft_type', 'image_url', 'created_at', 'updated_at']);
    appendSheet(wb, 'craft_stories', storiesRows, ['id', 'artisan_id', 'title', 'craft_name', 'region', 'history', 'materials_used', 'traditional_techniques', 'cultural_significance', 'manufacturing_process', 'image_url', 'created_at', 'updated_at']);
    appendSheet(wb, 'orders', ordersRows, ['id', 'customer_id', 'total_amount', 'address_json', 'status', 'payment_method', 'payment_status', 'items_json', 'created_at', 'updated_at']);
    appendSheet(wb, 'reviews', reviewsRows, ['id', 'customer_id', 'customer_name', 'product_id', 'rating', 'comment', 'created_at']);
    appendSheet(wb, 'wishlist', wishlistRows, ['id', 'customer_id', 'product_id']);
    appendSheet(wb, 'images', imagesRows, ['entity_type', 'entity_id', 'entity_name', 'image_field', 'image_url']);
    appendSheet(wb, 'README_EDIT_GUIDE', guideRows, ['Topic', 'Instructions']);

    XLSX.writeFile(wb, EXCEL_FILE_PATH);
    try {
      lastWriteTimestamp = fs.statSync(EXCEL_FILE_PATH).mtimeMs;
    } catch {
      lastWriteTimestamp = Date.now();
    }
    return true;
  } catch (err) {
    if (err.code === 'EBUSY' || err.code === 'EPERM') {
      console.warn(`⚠️ Could not save to ${path.basename(EXCEL_FILE_PATH)} because it is open in another program (e.g., Excel). Close Excel to persist changes.`);
    } else {
      console.error('❌ Error writing Excel data file:', err.message);
    }
    return false;
  } finally {
    isSaving = false;
  }
};

// Read all sheets from Excel workbook into normalized data object
export const loadFromExcel = () => {
  if (!fs.existsSync(EXCEL_FILE_PATH)) return null;

  const wb = XLSX.readFile(EXCEL_FILE_PATH);
  const readSheet = (name) => {
    const ws = wb.Sheets[name];
    return ws ? XLSX.utils.sheet_to_json(ws, { defval: '' }) : [];
  };

  // Optional fallback image lookup from "images" sheet
  const imageFallbackMap = new Map();
  for (const row of readSheet('images')) {
    const type = str(row.entity_type);
    const id = str(row.entity_id);
    const url = str(row.image_url);
    if (type && id && url) {
      imageFallbackMap.set(`${type}:${id}`, url);
    }
  }

  const users = readSheet('users')
    .filter((r) => str(r.name) || str(r.email))
    .map((r) => {
      const roleRaw = str(r.role, 'customer').toLowerCase();
      const role = ['customer', 'artisan', 'admin'].includes(roleRaw) ? roleRaw : 'customer';
      const user = {
        id: str(r.id) || crypto.randomUUID(),
        name: str(r.name),
        email: str(r.email).toLowerCase(),
        phone: str(r.phone),
        role,
        created_at: str(r.created_at) || new Date().toISOString()
      };
      const pwd = str(r.password);
      if (pwd) user.password = pwd;
      return user;
    });

  const artisans = readSheet('artisans')
    .filter((r) => str(r.name))
    .map((r) => {
      const id = str(r.id) || crypto.randomUUID();
      return {
        id,
        user_id: str(r.user_id),
        name: str(r.name),
        profile_image:
          str(r.profile_image) ||
          imageFallbackMap.get(`artisan:${id}`) ||
          'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&auto=format&fit=crop&q=80',
        location: str(r.location, 'India'),
        district: str(r.district),
        state: str(r.state),
        craft_type: str(r.craft_type, 'Traditional Handicrafts'),
        experience: num(r.experience, 1),
        description: str(r.description),
        latitude: num(r.latitude, 14.4258),
        longitude: num(r.longitude, 74.4172),
        verification_status: str(r.verification_status, 'approved'),
        created_at: str(r.created_at) || new Date().toISOString(),
        ...(str(r.updated_at) ? { updated_at: str(r.updated_at) } : {})
      };
    });

  // Auto-create artisan profile if a user has role='artisan' without an artisan row
  for (const u of users) {
    if (u.role === 'artisan' && !artisans.some((a) => a.user_id === u.id)) {
      artisans.push({
        id: crypto.randomUUID(),
        user_id: u.id,
        name: u.name,
        profile_image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&auto=format&fit=crop&q=80',
        location: 'India',
        district: '',
        state: '',
        craft_type: 'Traditional Handicrafts',
        experience: 1,
        description: 'Skilled local artisan crafting authentic handmade goods.',
        latitude: 14.4258,
        longitude: 74.4172,
        verification_status: 'approved',
        created_at: new Date().toISOString()
      });
    }
  }

  const categories = readSheet('categories')
    .filter((r) => str(r.name))
    .map((r) => {
      const id = str(r.id) || crypto.randomUUID();
      return {
        id,
        name: str(r.name),
        description: str(r.description),
        image: str(r.image) || imageFallbackMap.get(`category:${id}`) || ''
      };
    });

  const products = readSheet('products')
    .filter((r) => str(r.name))
    .map((r) => {
      const id = str(r.id) || crypto.randomUUID();
      return {
        id,
        artisan_id: str(r.artisan_id),
        category_id: str(r.category_id),
        name: str(r.name),
        description: str(r.description),
        price: num(r.price, 0),
        material: str(r.material),
        stock: num(r.stock, 0),
        production_time: str(r.production_time, '3-5 days'),
        craft_type: str(r.craft_type),
        image_url: str(r.image_url) || imageFallbackMap.get(`product:${id}`) || '',
        created_at: str(r.created_at) || new Date().toISOString(),
        ...(str(r.updated_at) ? { updated_at: str(r.updated_at) } : {})
      };
    });

  const craft_stories = readSheet('craft_stories')
    .filter((r) => str(r.title))
    .map((r) => {
      const id = str(r.id) || crypto.randomUUID();
      return {
        id,
        artisan_id: str(r.artisan_id),
        title: str(r.title),
        craft_name: str(r.craft_name),
        region: str(r.region),
        history: str(r.history),
        materials_used: str(r.materials_used),
        traditional_techniques: str(r.traditional_techniques),
        cultural_significance: str(r.cultural_significance),
        manufacturing_process: str(r.manufacturing_process),
        image_url: str(r.image_url) || imageFallbackMap.get(`craft_story:${id}`) || '',
        ...(str(r.created_at) ? { created_at: str(r.created_at) } : {}),
        ...(str(r.updated_at) ? { updated_at: str(r.updated_at) } : {})
      };
    });

  const orders = readSheet('orders')
    .filter((r) => str(r.id) || str(r.customer_id))
    .map((r) => ({
      id: str(r.id) || crypto.randomUUID(),
      customer_id: str(r.customer_id),
      total_amount: num(r.total_amount, 0),
      address: safeJsonParse(r.address_json, {}),
      status: str(r.status, 'pending'),
      payment_method: str(r.payment_method, 'Cash on Delivery'),
      payment_status: str(r.payment_status, 'pending'),
      items: safeJsonParse(r.items_json, []),
      created_at: str(r.created_at) || new Date().toISOString(),
      ...(str(r.updated_at) ? { updated_at: str(r.updated_at) } : {})
    }));

  const reviews = readSheet('reviews')
    .filter((r) => str(r.product_id))
    .map((r) => ({
      id: str(r.id) || crypto.randomUUID(),
      customer_id: str(r.customer_id),
      customer_name: str(r.customer_name),
      product_id: str(r.product_id),
      rating: num(r.rating, 5),
      comment: str(r.comment),
      created_at: str(r.created_at) || new Date().toISOString()
    }));

  const wishlist = readSheet('wishlist')
    .filter((r) => str(r.customer_id) && str(r.product_id))
    .map((r) => ({
      id: str(r.id) || crypto.randomUUID(),
      customer_id: str(r.customer_id),
      product_id: str(r.product_id)
    }));

  return {
    users,
    artisans,
    categories,
    products,
    craft_stories,
    orders,
    reviews,
    wishlist
  };
};

// Replace memoryStore arrays in-place so all imported references stay valid
export const syncMemoryStoreFromExcel = (memoryStore) => {
  const loaded = loadFromExcel();
  if (!loaded) return false;

  for (const key of Object.keys(loaded)) {
    if (Array.isArray(memoryStore[key])) {
      memoryStore[key].splice(0, memoryStore[key].length, ...loaded[key]);
    } else {
      memoryStore[key] = loaded[key];
    }
  }
  return true;
};

// Initialize store from Excel if it exists, or seed Excel from initialData
export const initExcelStore = (memoryStore) => {
  if (fs.existsSync(EXCEL_FILE_PATH)) {
    const ok = syncMemoryStoreFromExcel(memoryStore);
    if (ok) {
      try {
        lastWriteTimestamp = fs.statSync(EXCEL_FILE_PATH).mtimeMs;
      } catch {
        // ignore
      }
      console.log(`📊 Loaded all data from Excel: ${EXCEL_FILE_PATH}`);
    }
  } else {
    saveToExcel(memoryStore);
    console.log(`📊 Created initial Excel data workbook: ${EXCEL_FILE_PATH}`);
  }
};

// Watch Excel file for external edits (e.g. user editing/adding rows in Excel)
export const watchExcelFile = (memoryStore) => {
  if (!fs.existsSync(EXCEL_FILE_PATH)) return null;

  let debounceTimer = null;
  try {
    const watcher = fs.watch(EXCEL_FILE_PATH, () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        try {
          if (!fs.existsSync(EXCEL_FILE_PATH)) return;
          const mtime = fs.statSync(EXCEL_FILE_PATH).mtimeMs;
          // Ignore writes triggered by saveToExcel itself
          if (Math.abs(mtime - lastWriteTimestamp) < 1000) return;

          const ok = syncMemoryStoreFromExcel(memoryStore);
          if (ok) {
            lastWriteTimestamp = mtime;
            console.log(`🔄 Excel file changed externally — reloaded ${memoryStore.users.length} users, ${memoryStore.artisans.length} artisans, ${memoryStore.products.length} products.`);
          }
        } catch (err) {
          console.warn('⚠️ Waiting to reload Excel file:', err.message);
        }
      }, 500);
    });
    return watcher;
  } catch (err) {
    console.warn('⚠️ Could not watch Excel file for live changes:', err.message);
    return null;
  }
};
