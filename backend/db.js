const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./traceability.db');

// Initialize schema
db.serialize(() => {
  // Create products table
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
<<<<<<< HEAD
      trace_id TEXT UNIQUE NOT NULL
=======
      trace_id TEXT NOT NULL UNIQUE,
      traceability_param TEXT
>>>>>>> restore-detached
    )
  `);

  // Create stages table
  db.run(`
    CREATE TABLE IF NOT EXISTS stages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER NOT NULL,
      stage_name TEXT NOT NULL,
      stage_order INTEGER NOT NULL,
<<<<<<< HEAD
      FOREIGN KEY (product_id) REFERENCES products(id)
=======
      parent_stage_id INTEGER,
      traceability_value REAL,
      FOREIGN KEY(product_id) REFERENCES products(id),
      FOREIGN KEY(parent_stage_id) REFERENCES stages(id)
>>>>>>> restore-detached
    )
  `);

  // Check and update schema for stages table
  db.all(`PRAGMA table_info(stages)`, (err, columns) => {
    if (err) {
      console.error(`[${new Date().toISOString()}] Error checking stages table schema: ${err.message}`);
      return;
    }

    // Ensure columns is an array
    const columnArray = Array.isArray(columns) ? columns : [];
    
    // Check for parent_stage_id
    if (!columnArray.some(col => col.name === 'parent_stage_id')) {
      console.log(`[${new Date().toISOString()}] Adding parent_stage_id column to stages table`);
      db.run(`ALTER TABLE stages ADD COLUMN parent_stage_id INTEGER`, (err) => {
        if (err) {
          console.error(`[${new Date().toISOString()}] Error adding parent_stage_id column: ${err.message}`);
        } else {
          console.log(`[${new Date().toISOString()}] parent_stage_id column added successfully`);
        }
      });
    }

    // Check for traceability_value
    if (!columnArray.some(col => col.name === 'traceability_value')) {
      console.log(`[${new Date().toISOString()}] Adding traceability_value column to stages table`);
      db.run(`ALTER TABLE stages ADD COLUMN traceability_value REAL`, (err) => {
        if (err) {
          console.error(`[${new Date().toISOString()}] Error adding traceability_value column: ${err.message}`);
        } else {
          console.log(`[${new Date().toISOString()}] traceability_value column added successfully`);
        }
      });
    }
  });
<<<<<<< HEAD
  db.run(`
    CREATE TABLE IF NOT EXISTS sub_stages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      stage_id INTEGER,
      sub_stage_name TEXT NOT NULL,
      FOREIGN KEY (stage_id) REFERENCES stages(id)
    )
  `, (err) => {
    if (err) console.error('❌ Error creating sub_stages table:', err.message);
    else console.log('✅ Sub_stages table created or already exists');
=======

  // Check and update schema for products table (remove traceability_value if it exists)
  db.all(`PRAGMA table_info(products)`, (err, columns) => {
    if (err) {
      console.error(`[${new Date().toISOString()}] Error checking products table schema: ${err.message}`);
      return;
    }

    // Ensure columns is an array
    const columnArray = Array.isArray(columns) ? columns : [];
    
    if (columnArray.some(col => col.name === 'traceability_value')) {
      console.log(`[${new Date().toISOString()}] Migrating products table to remove traceability_value`);
      db.serialize(() => {
        // Create new products table without traceability_value
        db.run(`
          CREATE TABLE products_new (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            trace_id TEXT NOT NULL UNIQUE,
            traceability_param TEXT
          )
        `);
        // Copy data to new table
        db.run(`
          INSERT INTO products_new (id, name, trace_id, traceability_param)
          SELECT id, name, trace_id, traceability_param FROM products
        `);
        // Drop old table and rename new one
        db.run(`DROP TABLE products`);
        db.run(`ALTER TABLE products_new RENAME TO products`, (err) => {
          if (err) {
            console.error(`[${new Date().toISOString()}] Error migrating products table: ${err.message}`);
          } else {
            console.log(`[${new Date().toISOString()}] Products table migrated successfully`);
          }
        });
      });
    }
>>>>>>> restore-detached
  });

  // Create fields table
  db.run(`
    CREATE TABLE IF NOT EXISTS fields (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      stage_id INTEGER NOT NULL,
      field_name TEXT NOT NULL,
      field_value TEXT NOT NULL,
      FOREIGN KEY(stage_id) REFERENCES stages(id)
    )
  `);

  // Create rules table
  db.run(`
    CREATE TABLE IF NOT EXISTS rules (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      rule_name TEXT NOT NULL,
      stage_name TEXT NOT NULL,
      operator TEXT NOT NULL,
      threshold REAL NOT NULL,
      recipient TEXT NOT NULL
    )
  `);

  // Create alerts table
  db.run(`
    CREATE TABLE IF NOT EXISTS alerts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      rule_id INTEGER NOT NULL,
      product_id INTEGER NOT NULL,
      stage_id INTEGER NOT NULL,
      triggered_value REAL NOT NULL,
      message TEXT NOT NULL,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      is_read INTEGER DEFAULT 0,
      FOREIGN KEY(rule_id) REFERENCES rules(id) ON DELETE CASCADE,
      FOREIGN KEY(product_id) REFERENCES products(id) ON DELETE CASCADE,
      FOREIGN KEY(stage_id) REFERENCES stages(id) ON DELETE CASCADE
    )
  `);
});

module.exports = db;