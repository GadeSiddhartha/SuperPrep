require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

const runMigration = async () => {
  const isLocalDB = ['localhost', '127.0.0.1', '::1'].includes(process.env.DB_HOST);

  console.log(`🔌 Connecting to MySQL at ${process.env.DB_HOST}...`);

  // Step 1: Connect WITHOUT db to create it first
  const rootConn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    ssl: isLocalDB ? undefined : { rejectUnauthorized: false },
  });

  await rootConn.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``);
  console.log(`✅ Database '${process.env.DB_NAME}' ready`);
  await rootConn.end();

  // Step 2: Connect WITH db and run each CREATE TABLE individually
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: isLocalDB ? undefined : { rejectUnauthorized: false },
  });

  try {
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');

    // Split on semicolons, filter empty/comment lines
    const statements = schema
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--') && !s.startsWith('USE'));

    console.log(`📦 Running ${statements.length} CREATE TABLE statements...`);

    for (const stmt of statements) {
      await conn.query(stmt);
    }

    console.log('✅ Migration complete! All tables created.');

    // Verify
    const [tables] = await conn.query('SHOW TABLES');
    console.log('📋 Tables created:', tables.map(t => Object.values(t)[0]).join(', '));

  } catch (err) {
    console.error('❌ Migration failed:', err.message);
    process.exit(1);
  } finally {
    await conn.end();
    process.exit(0);
  }
};

runMigration();
