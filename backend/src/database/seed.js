require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const { pool } = require('../config/db');

const runSeed = async () => {
  try {
    const seedPath = path.join(__dirname, 'seed.sql');
    const seed = fs.readFileSync(seedPath, 'utf8');

    console.log('🌱 Running seed statements...');

    // Create a temporary connection that allows multiple statements
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT) || 3306,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      charset: 'utf8mb4',
      multipleStatements: true,
      ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: true } : undefined,
    });

    try {
      await connection.query(seed);
      console.log('✅ Database seeded successfully!');
    } catch (err) {
      if (err.code !== 'ER_DUP_ENTRY') {
        console.warn('Seed statement warning:', err.message);
      }
    } finally {
      await connection.end();
      // Ensure the pool is closed so the script can exit
      await pool.end();
    }
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
};

runSeed();
