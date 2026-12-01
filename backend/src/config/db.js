// ============================================================================
// Database & Storage Connection Client
// Supports Supabase PostgreSQL, Direct PG, or In-Memory Mock Fallback
// ============================================================================

import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import pg from 'pg';
import { initialData } from '../db/mockData.js';
import {
  EXCEL_FILE_PATH,
  initExcelStore,
  saveToExcel,
  syncMemoryStoreFromExcel,
  watchExcelFile
} from '../services/excelStore.js';

dotenv.config();

const { Pool } = pg;

export const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  supabaseUrl: process.env.SUPABASE_URL,
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY,
  supabaseServiceKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  databaseUrl: process.env.DATABASE_URL,
  geminiApiKey: process.env.GEMINI_API_KEY
};

// Check if live Supabase is configured
const hasLiveSupabase = Boolean(
  config.supabaseUrl &&
  config.supabaseAnonKey &&
  !config.supabaseUrl.includes('sample-project') &&
  !config.supabaseUrl.includes('your-project')
);

export let supabase = null;
if (hasLiveSupabase) {
  try {
    supabase = createClient(
      config.supabaseUrl,
      config.supabaseServiceKey || config.supabaseAnonKey
    );
    console.log('✅ Supabase client initialized.');
  } catch (err) {
    console.warn('⚠️ Could not initialize Supabase client:', err.message);
  }
}

// Check if Direct PG connection string is configured
let pool = null;
if (config.databaseUrl && !config.databaseUrl.includes('your-db-password')) {
  try {
    pool = new Pool({
      connectionString: config.databaseUrl,
      ssl: { rejectUnauthorized: false }
    });
    console.log('✅ PostgreSQL connection pool initialized.');
  } catch (err) {
    console.warn('⚠️ Could not initialize PostgreSQL pool:', err.message);
  }
}

// In-Memory state clone for instant local execution (backed by Excel workbook)
export const memoryStore = {
  users: [...initialData.users],
  artisans: [...initialData.artisans],
  categories: [...initialData.categories],
  products: [...initialData.products],
  craft_stories: [...initialData.craft_stories],
  orders: [...initialData.orders],
  reviews: [...initialData.reviews],
  wishlist: [...initialData.wishlist]
};

// Load existing Excel data (or create artisan_market_data.xlsx) and watch for edits
initExcelStore(memoryStore);
if (process.env.NODE_ENV !== 'test') {
  watchExcelFile(memoryStore);
}

export const persistStore = () => saveToExcel(memoryStore);
export const reloadStoreFromExcel = () => syncMemoryStoreFromExcel(memoryStore);
export { EXCEL_FILE_PATH };

export const getDbStatus = () => {
  if (pool) return { mode: 'PostgreSQL Direct Pool', connected: true };
  if (supabase) return { mode: 'Supabase Cloud API', connected: true };
  return {
    mode: 'Excel Workbook Store (artisan_market_data.xlsx)',
    connected: true,
    excelFile: EXCEL_FILE_PATH
  };
};

export default {
  supabase,
  pool,
  memoryStore,
  persistStore,
  reloadStoreFromExcel,
  EXCEL_FILE_PATH,
  getDbStatus
};
