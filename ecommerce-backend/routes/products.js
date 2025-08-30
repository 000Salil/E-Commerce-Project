const express = require('express');
const db = require('../config/database');
const router = express.Router();

router.get('/', (req, res) => {
  db.all('SELECT * FROM products', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

router.get('/:id', (req, res) => {
  const id = req.params.id;
  
  db.get('SELECT * FROM products WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else if (!row) {
      res.status(404).json({ error: 'Product not found' });
    } else {
      res.json(row);
    }
  });
});

router.post('/reset-sample', (req, res) => {
  db.run('DELETE FROM products', (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    const { sampleProducts } = require('./addSampleProducts');
    let addedCount = 0;
    
    sampleProducts.forEach(product => {
      db.run(
        `INSERT INTO products (name, description, price, image_url, category, stock) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [product.name, product.description, product.price, product.image_url, product.category, product.stock],
        function(err) {
          if (err) {
            console.error('Error adding product:', err);
          } else {
            addedCount++;
          }
          if (addedCount + errors.length === sampleProducts.length) {
            res.json({ 
              message: `Added ${addedCount} sample products` 
            });
          }
        }
      );
    });
  });
});

module.exports = router;