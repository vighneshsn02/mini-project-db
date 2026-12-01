// ============================================================================
// Database Migration & Seed Runner
// Runs schema.sql and seedData.sql against configured PostgreSQL / Supabase
// ============================================================================

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const { Pool } = pg;

async function runSeed() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl || databaseUrl.includes('your-db-password')) {
    console.log('ℹ️  DATABASE_URL is not configured in backend/.env.');
    console.log('   The application uses the comprehensive mock dataset in memory.');
    console.log('   To seed a live Supabase PostgreSQL database:');
    console.log('   1. Obtain your Postgres URI from Supabase Dashboard -> Project Settings -> Database');
    console.log('   2. Set DATABASE_URL in backend/.env');
    console.log('   3. Run: npm run seed');
    process.exit(0);
  }

  const pool = new Pool({
    connectionString: databaseUrl,
    ssl: { rejectUnauthorized: false }
  });

  try {
    console.log(' Connecting to PostgreSQL database...');
    const client = await pool.connect();
    console.log(' Connected successfully.');

    const schemaPath = path.join(__dirname, 'schema.sql');
    const seedPath = path.join(__dirname, 'seeds', 'seedData.sql');

    console.log(' Executing schema.sql...');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    await client.query(schemaSql);
    console.log(' Schema created successfully.');

    console.log(' Executing seedData.sql...');
    const seedSql = fs.readFileSync(seedPath, 'utf8');
    await client.query(seedSql);
    console.log(' Seed data inserted successfully (10 artisans, 30 products, 8 categories, stories, orders, reviews).');

    client.release();
    await pool.end();
    console.log(' Migration & Seeding Complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Database seeding error:', error.message);
    process.exit(1);
  }
}

runSeed();
