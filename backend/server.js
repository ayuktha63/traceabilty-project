const express = require('express');
const cors = require('cors');
const db = require('./db');
<<<<<<< HEAD
=======

>>>>>>> restore-detached
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

<<<<<<< HEAD
// Create simulations table
db.run(`
  CREATE TABLE IF NOT EXISTS simulations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER,
    field_name TEXT NOT NULL,
    additional_value REAL NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(id)
  )
`, (err) => {
  if (err) console.error('❌ Error creating simulations table:', err.message);
  else console.log('✅ Simulations table created or already exists');
});
=======
// --- Helper function for checking alerts ---
const checkAndTriggerAlerts = (stageId, traceabilityValue) => {
  db.get(`SELECT s.stage_name, s.product_id, p.trace_id FROM stages s JOIN products p ON s.product_id = p.id WHERE s.id = ?`, [stageId], (err, stageInfo) => {
    if (err || !stageInfo) {
      console.error(`[${new Date().toISOString()}] Could not find stage info for ID ${stageId} to check alerts.`);
      return;
    }

    db.all(`SELECT * FROM rules WHERE stage_name = ?`, [stageInfo.stage_name], (err, rules) => {
      if (err || !rules) return;
>>>>>>> restore-detached

      rules.forEach(rule => {
        let triggered = false;
        const value = parseFloat(traceabilityValue);
        const threshold = parseFloat(rule.threshold);

        switch (rule.operator) {
          case 'GREATER_THAN':
            if (value > threshold) triggered = true;
            break;
          case 'LESS_THAN':
            if (value < threshold) triggered = true;
            break;
          case 'EQUALS':
            if (value === threshold) triggered = true;
            break;
        }

        if (triggered) {
          const message = `${rule.rule_name} on Product ${stageInfo.trace_id}. Stage "${stageInfo.stage_name}" value of ${value.toFixed(2)} violated threshold of ${threshold.toFixed(2)}.`;
          db.run(`INSERT INTO alerts (rule_id, product_id, stage_id, triggered_value, message) VALUES (?, ?, ?, ?, ?)`,
            [rule.id, stageInfo.product_id, stageId, value, message],
            (err) => {
              if (err) {
                console.error(`[${new Date().toISOString()}] Error creating alert: ${err.message}`);
              } else {
                console.log(`[${new Date().toISOString()}] Alert triggered and created: ${message}`);
              }
            }
          );
        }
      });
    });
  });
};


// Create a new product with default stages
app.post('/products', (req, res) => {
<<<<<<< HEAD
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }
=======
  const { name, traceability_param, includeRecycling } = req.body;
>>>>>>> restore-detached
  const trace_id = `TRACE-${Date.now()}`;
  console.log(`[${new Date().toISOString()}] Creating product: ${name}, Trace ID: ${trace_id}, Traceability Param: ${traceability_param}, Include Recycling: ${includeRecycling}`);

  db.run(
<<<<<<< HEAD
    'INSERT INTO products (name, trace_id) VALUES (?, ?)',
    [name, trace_id],
=======
    `INSERT INTO products (name, trace_id, traceability_param) VALUES (?, ?, ?)`,
    [name, trace_id, traceability_param],
>>>>>>> restore-detached
    function (err) {
      if (err) {
        console.error(`[${new Date().toISOString()}] Error creating product: ${err.message}`);
        return res.status(500).json({ error: err.message });
      }
<<<<<<< HEAD
      console.log(`✅ Product created: ${name} (ID: ${this.lastID}, Trace ID: ${trace_id})`);
      res.json({ id: this.lastID, name, trace_id });
    }
  );
});

app.post('/products/:productId/stages', (req, res) => {
  const { productId } = req.params;
  const { stage_name, stage_order } = req.body;

  if (!stage_name || !stage_order) {
    return res.status(400).json({ error: 'Stage name and order are required' });
  }

  db.run(
    'INSERT INTO stages (product_id, stage_name, stage_order) VALUES (?, ?, ?)',
    [productId, stage_name, stage_order],
    function (err) {
      if (err) {
        console.error('❌ Error adding stage:', err.message);
        return res.status(500).json({ error: err.message });
      }
      console.log(`✅ Added stage "${stage_name}" (ID: ${this.lastID}) to Product ID: ${productId}`);
      res.json({ id: this.lastID, product_id: productId, stage_name, stage_order });
    }
  );
});

app.post('/stages/:stageId/sub-stages', (req, res) => {
  const { stageId } = req.params;
  const { sub_stage_name } = req.body;

  if (!sub_stage_name) {
    return res.status(400).json({ error: 'Sub-stage name is required' });
  }

  db.run(
    'INSERT INTO sub_stages (stage_id, sub_stage_name) VALUES (?, ?)',
    [stageId, sub_stage_name],
    function (err) {
      if (err) {
        console.error('❌ Error adding sub-stage:', err.message);
        return res.status(500).json({ error: err.message });
      }
      console.log(`✅ Added sub-stage "${sub_stage_name}" (ID: ${this.lastID}) to Stage ID: ${stageId}`);
      res.json({ id: this.lastID, stage_id: stageId, sub_stage_name });
    }
  );
});

app.post('/stages/:stageId/fields', (req, res) => {
  const { stageId } = req.params;
  const { field_name, field_value } = req.body;

  if (!field_name) {
    return res.status(400).json({ error: 'Field name is required' });
  }

  db.run(
    'INSERT INTO stage_fields (stage_id, field_name, field_value) VALUES (?, ?, ?)',
    [stageId, field_name, field_value],
    function (err) {
      if (err) {
        console.error('❌ Error adding field:', err.message);
        return res.status(500).json({ error: err.message });
      }
      console.log(`✅ Field added to Stage ID ${stageId} ➜ ${field_name}: ${field_value}`);
      res.json({ id: this.lastID, stage_id: stageId, field_name, field_value });
    }
  );
});

app.post('/sub-stages/:subStageId/fields', (req, res) => {
  const { subStageId } = req.params;
  const { field_name, field_value } = req.body;

  if (!field_name) {
    return res.status(400).json({ error: 'Field name is required' });
  }

  db.run(
    'INSERT INTO sub_stage_fields (sub_stage_id, field_name, field_value) VALUES (?, ?, ?)',
    [subStageId, field_name, field_value],
    function (err) {
      if (err) {
        console.error('❌ Error adding field to sub-stage:', err.message);
        return res.status(500).json({ error: err.message });
      }
      console.log(`✅ Field added to Sub-Stage ID ${subStageId} ➜ ${field_name}: ${field_value}`);
      res.json({ id: this.lastID, sub_stage_id: subStageId, field_name, field_value });
=======
      const productId = this.lastID;
      console.log(`[${new Date().toISOString()}] Product created successfully: ID ${productId}`);

      // Define default stages
      const defaultStages = [
        { name: 'Raw Material Sourcing', order: 1 },
        { name: 'Manufacturing', order: 2 },
        { name: 'Processing / Assembling', order: 3 },
        { name: 'Packaging', order: 4 },
        { name: 'Transportation / Distribution', order: 5 },
        { name: 'Retail / Sales', order: 6 },
        { name: 'Customer / End-User', order: 7 },
        ...(includeRecycling ? [{ name: 'Return / Recycling', order: 8 }] : [])
      ];

      // Insert default stages
      db.serialize(() => {
        defaultStages.forEach((stage) => {
          db.run(
            `INSERT INTO stages (product_id, stage_name, stage_order, parent_stage_id, traceability_value) VALUES (?, ?, ?, ?, ?)`,
            [productId, stage.name, stage.order, null, 0],
            function (err) {
              if (err) {
                console.error(`[${new Date().toISOString()}] Error creating stage ${stage.name}: ${err.message}`);
              } else {
                console.log(`[${new Date().toISOString()}] Stage ${stage.name} created for product ID: ${productId}`);
              }
            }
          );
        });
      });

      res.json({ id: productId, name, trace_id, traceability_param });
>>>>>>> restore-detached
    }
  );
});

// Get all products
app.get('/products', (req, res) => {
  console.log(`[${new Date().toISOString()}] Fetching all products`);
  db.all(`SELECT * FROM products ORDER BY id DESC`, (err, rows) => {
    if (err) {
      console.error(`[${new Date().toISOString()}] Error fetching products: ${err.message}`);
      return res.status(500).json({ error: err.message });
    }
    console.log(`[${new Date().toISOString()}] Fetched ${rows.length} products`);
    res.json(rows);
  });
});

// Add a sub-stage to a product with fields
app.post('/products/:productId/stages', (req, res) => {
  const { stage_name, stage_order, parent_stage_id, traceability_value, fields } = req.body;
  const { productId } = req.params;
  console.log(`[${new Date().toISOString()}] Adding sub-stage: ${stage_name} (Order: ${stage_order}, Parent: ${parent_stage_id}, Traceability Value: ${traceability_value}) to product ID: ${productId}`);
  const value = parseFloat(traceability_value) || 0;

<<<<<<< HEAD
  db.run('DELETE FROM products WHERE id = ?', [id], function (err) {
    if (err) {
      console.error('❌ Error deleting product:', err);
      return res.status(500).json({ error: 'Failed to delete product' });
    }
    db.run('DELETE FROM stages WHERE product_id = ?', [id]);
    db.run('DELETE FROM sub_stages WHERE stage_id IN (SELECT id FROM stages WHERE product_id = ?)', [id]);
    db.run('DELETE FROM simulations WHERE product_id = ?', [id]);
    res.json({ message: 'Product deleted successfully' });
  });
});

app.get('/trace/:traceId', (req, res) => {
  const { traceId } = req.params;

  db.get('SELECT * FROM products WHERE trace_id = ?', [traceId], (err, product) => {
    if (err) {
      console.error('❌ Error fetching product:', err.message);
      return res.status(500).json({ error: err.message });
    }
    if (!product) {
      console.error('❌ Product not found for traceId:', traceId);
      return res.status(404).json({ error: 'Product not found' });
    }

    db.all(
      'SELECT * FROM stages WHERE product_id = ? ORDER BY stage_order ASC',
      [product.id],
      (err, stages) => {
=======
  db.serialize(() => {
    db.run(
      `INSERT INTO stages (product_id, stage_name, stage_order, parent_stage_id, traceability_value) VALUES (?, ?, ?, ?, ?)`,
      [productId, stage_name, stage_order, parent_stage_id, value],
      function (err) {
>>>>>>> restore-detached
        if (err) {
          console.error(`[${new Date().toISOString()}] Error adding sub-stage: ${err.message}`);
          return res.status(500).json({ error: err.message });
        }
        const stageId = this.lastID;
        console.log(`[${new Date().toISOString()}] Sub-stage added successfully: ID ${stageId}`);
        checkAndTriggerAlerts(stageId, value); // <-- TRIGGER ALERT CHECK

<<<<<<< HEAD
        db.all(
          'SELECT * FROM simulations WHERE product_id = ?',
          [product.id],
          (err, simulations) => {
            if (err) {
              console.error('❌ Error fetching simulations:', err.message);
              return res.status(500).json({ error: err.message });
            }

            const stagesWithFields = [];
            let stageIndex = 0;

            const fetchFieldsForStage = () => {
              if (stageIndex >= stages.length) {
                console.log(`✅ Returning product and stages for traceId: ${traceId}`);
                return res.json({ product, stages: stagesWithFields, simulations });
              }

              const stage = stages[stageIndex];

              db.all(
                'SELECT * FROM stage_fields WHERE stage_id = ?',
                [stage.id],
                (err, fields) => {
                  if (err) {
                    console.error('❌ Error fetching stage fields:', err.message);
                    return res.status(500).json({ error: err.message });
                  }

                  db.all(
                    'SELECT * FROM sub_stages WHERE stage_id = ?',
                    [stage.id],
                    (err, subStages) => {
                      if (err) {
                        console.error('❌ Error fetching sub-stages:', err.message);
                        return res.status(500).json({ error: err.message });
                      }

                      const subStagesWithFields = [];
                      let subStageIndex = 0;

                      const fetchFieldsForSubStage = () => {
                        if (subStageIndex >= subStages.length) {
                          stagesWithFields.push({ ...stage, fields: fields || [], sub_stages: subStagesWithFields });
                          stageIndex++;
                          return fetchFieldsForStage();
                        }

                        const subStage = subStages[subStageIndex];

                        db.all(
                          'SELECT * FROM sub_stage_fields WHERE sub_stage_id = ?',
                          [subStage.id],
                          (err, subFields) => {
                            if (err) {
                              console.error('❌ Error fetching sub-stage fields:', err.message);
                              return res.status(500).json({ error: err.message });
                            }
                            subStagesWithFields.push({ ...subStage, fields: subFields || [] });
                            subStageIndex++;
                            fetchFieldsForSubStage();
                          }
                        );
                      };

                      fetchFieldsForSubStage();
                    }
                  );
                }
              );
            };

            fetchFieldsForStage();
          }
        );
=======
        // Insert fields for the sub-stage
        if (fields && Array.isArray(fields) && fields.length > 0) {
          fields.forEach((field) => {
            if (field.name.trim() && field.value.trim()) {
              db.run(
                `INSERT INTO fields (stage_id, field_name, field_value) VALUES (?, ?, ?)`,
                [stageId, field.name, field.value],
                function (err) {
                  if (err) {
                    console.error(`[${new Date().toISOString()}] Error adding field to sub-stage ${stageId}: ${err.message}`);
                  } else {
                    console.log(`[${new Date().toISOString()}] Field added to sub-stage ${stageId}: ${field.name} = ${field.value}`);
                  }
                }
              );
            }
          });
        }

        res.json({ id: stageId, product_id: productId, stage_name, stage_order, parent_stage_id, traceability_value: value, fields });
>>>>>>> restore-detached
      }
    );
  });
});

<<<<<<< HEAD
app.post('/simulate/:traceId', (req, res) => {
  const { traceId } = req.params;
  const { field_name, additional_value } = req.body;

  if (!field_name || additional_value === undefined) {
    return res.status(400).json({ error: 'Field name and additional value are required' });
  }
=======
// Add a field to a stage with traceability value
app.post('/stages/:stageId/fields', (req, res) => {
  const { field_name, field_value, traceability_value } = req.body;
  const { stageId } = req.params;
  console.log(`[${new Date().toISOString()}] Adding field: ${field_name} = ${field_value}, Traceability Value: ${traceability_value} to stage ID: ${stageId}`);
  const value = parseFloat(traceability_value) || 0;
>>>>>>> restore-detached

  db.serialize(() => {
    db.run(
      `INSERT INTO fields (stage_id, field_name, field_value) VALUES (?, ?, ?)`,
      [stageId, field_name, field_value],
      function (err) {
        if (err) {
          console.error(`[${new Date().toISOString()}] Error adding field: ${err.message}`);
          return res.status(500).json({ error: err.message });
        }
        console.log(`[${new Date().toISOString()}] Field added successfully: ID ${this.lastID}`);

        // Update stage's traceability_value
        db.run(
          `UPDATE stages SET traceability_value = ? WHERE id = ?`,
          [value, stageId],
          function (err) {
            if (err) {
              console.error(`[${new Date().toISOString()}] Error updating traceability value: ${err.message}`);
              return res.status(500).json({ error: err.message });
            }
            console.log(`[${new Date().toISOString()}] Traceability value updated for stage ID: ${stageId}`);
            checkAndTriggerAlerts(stageId, value); // <-- TRIGGER ALERT CHECK
            res.json({ id: this.lastID, stage_id: stageId, field_name, field_value, traceability_value: value });
          }
        );
      }
    );
  });
});

// Get all stages and fields for a product using trace_id
app.get('/trace/:traceId', (req, res) => {
  const { traceId } = req.params;
  console.log(`[${new Date().toISOString()}] Fetching trace data for Trace ID: ${traceId}`);
  db.get(`SELECT * FROM products WHERE trace_id = ?`, [traceId], (err, product) => {
    if (err || !product) {
      console.error(`[${new Date().toISOString()}] Product not found for Trace ID: ${traceId}${err ? `, Error: ${err.message}` : ''}`);
      return res.status(404).json({ error: 'Product not found' });
    }

<<<<<<< HEAD
    db.run(
      'INSERT INTO simulations (product_id, field_name, additional_value) VALUES (?, ?, ?)',
      [product.id, field_name, additional_value],
      function (err) {
        if (err) {
          console.error('❌ Error saving simulation:', err.message);
          return res.status(500).json({ error: err.message });
        }
        console.log(`✅ Simulation saved for Product ID: ${product.id}, Field: ${field_name}, Value: ${additional_value}`);
        res.json({ id: this.lastID, product_id: product.id, field_name, additional_value });
=======
    db.all(
      `SELECT * FROM stages WHERE product_id = ? ORDER BY stage_order ASC, parent_stage_id ASC, id ASC`,
      [product.id],
      (err, stages) => {
        if (err) {
          console.error(`[${new Date().toISOString()}] Error fetching stages: ${err.message}`);
          return res.status(500).json({ error: err.message });
        }
        console.log(`[${new Date().toISOString()}] Fetched ${stages.length} stages for product ID: ${product.id}`);

        const stageIds = stages.map((s) => s.id);
        if (stageIds.length === 0) {
          console.log(`[${new Date().toISOString()}] No stages found for product ID: ${product.id}`);
          return res.json({ product, stages: [] });
        }

        db.all(
          `SELECT * FROM fields WHERE stage_id IN (${stageIds.map(() => '?').join(',')})`,
          stageIds,
          (err, fields) => {
            if (err) {
              console.error(`[${new Date().toISOString()}] Error fetching fields: ${err.message}`);
              return res.status(500).json({ error: err.message });
            }
            console.log(`[${new Date().toISOString()}] Fetched ${fields.length} fields for ${stageIds.length} stages`);
            const fieldsByStage = {};
            fields.forEach((f) => {
              if (!fieldsByStage[f.stage_id]) fieldsByStage[f.stage_id] = [];
              fieldsByStage[f.stage_id].push(f);
            });

            const stagesWithFields = stages.map((s) => ({
              ...s,
              fields: fieldsByStage[s.id] || [],
              parent_stage_name: s.parent_stage_id ? stages.find(p => p.id === s.parent_stage_id)?.stage_name || 'Unknown' : null
            }));

            res.json({ product, stages: stagesWithFields });
          }
        );
>>>>>>> restore-detached
      }
    );
  });
});

// Delete a product (and its associated stages and fields)
app.delete('/products/:id', (req, res) => {
  const { id } = req.params;
  const tx = db;
  console.log(`[${new Date().toISOString()}] Deleting product ID: ${id}`);

  tx.serialize(() => {
    tx.run('BEGIN TRANSACTION');
    tx.run(`DELETE FROM fields WHERE stage_id IN (
               SELECT id FROM stages WHERE product_id = ?
             )`, [id], (err) => {
      if (err) console.error(`[${new Date().toISOString()}] Error deleting fields: ${err.message}`);
    });
    tx.run(`DELETE FROM stages WHERE product_id = ?`, [id], (err) => {
      if (err) console.error(`[${new Date().toISOString()}] Error deleting stages: ${err.message}`);
    });
    tx.run(`DELETE FROM products WHERE id = ?`, [id], function(err) {
      if (err) {
        console.error(`[${new Date().toISOString()}] Error deleting product: ${err.message}`);
        tx.run('ROLLBACK');
        return res.status(500).json({ error: err.message });
      }
      tx.run('COMMIT');
      if (this.changes === 0) {
        console.log(`[${new Date().toISOString()}] Product ID: ${id} not found`);
        return res.status(404).json({ error: 'Product not found' });
      }
      console.log(`[${new Date().toISOString()}] Product ID: ${id} deleted successfully`);
      res.json({ success: true });
    });
  });
});

// --- Rules Endpoints ---
app.post('/rules', (req, res) => {
  const { rule_name, stage_name, operator, threshold, recipient } = req.body;
  db.run(
    `INSERT INTO rules (rule_name, stage_name, operator, threshold, recipient) VALUES (?, ?, ?, ?, ?)`,
    [rule_name, stage_name, operator, threshold, recipient],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

app.get('/rules', (req, res) => {
  db.all(`SELECT * FROM rules ORDER BY id DESC`, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.delete('/rules/:id', (req, res) => {
  db.run(`DELETE FROM rules WHERE id = ?`, [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

// --- Alerts Endpoints ---
app.get('/alerts', (req, res) => {
  const { read } = req.query;
  let query = `
    SELECT a.*, r.rule_name, p.trace_id as product_trace_id 
    FROM alerts a 
    JOIN rules r ON a.rule_id = r.id
    JOIN products p ON a.product_id = p.id
  `;
  const params = [];
  if (read === 'false') {
    query += ' WHERE a.is_read = ?';
    params.push(0);
  }
  query += ' ORDER BY a.timestamp DESC';

  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.put('/alerts/:id/read', (req, res) => {
  db.run(`UPDATE alerts SET is_read = 1 WHERE id = ?`, [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

app.delete('/alerts/:id', (req, res) => {
  db.run(`DELETE FROM alerts WHERE id = ?`, [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Alert not found' });
    console.log(`[${new Date().toISOString()}] Alert ID: ${req.params.id} deleted successfully`);
    res.json({ success: true });
  });
});

app.listen(PORT, () => {
  console.log(`[${new Date().toISOString()}] Server running on http://localhost:${PORT}`);
});