const express = require('express');
const db = require('../config/database');
const authenticateToken = require('../middleware/auth'); // You'll need to create this
const router = express.Router();

// Get user's cart
router.get('/', authenticateToken, (req, res) => {
  const userId = req.user.userId;

  db.all(`
    SELECT cart.*, products.name, products.price, products.image_url 
    FROM cart 
    JOIN products ON cart.product_id = products.id 
    WHERE cart.user_id = ?
  `, [userId], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

// Add to cart
router.post('/', authenticateToken, (req, res) => {
  const userId = req.user.userId;
  const { productId, quantity = 1 } = req.body;

  // Check if product already in cart
  db.get(
    'SELECT * FROM cart WHERE user_id = ? AND product_id = ?',
    [userId, productId],
    (err, row) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (row) {
        // Update quantity if already in cart
        const newQuantity = row.quantity + quantity;
        db.run(
          'UPDATE cart SET quantity = ? WHERE id = ?',
          [newQuantity, row.id],
          function(err) {
            if (err) {
              res.status(500).json({ error: err.message });
            } else {
              res.json({ message: 'Cart updated', cartId: row.id });
            }
          }
        );
      } else {
        // Add new item to cart
        db.run(
          'INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)',
          [userId, productId, quantity],
          function(err) {
            if (err) {
              res.status(500).json({ error: err.message });
            } else {
              res.json({ message: 'Item added to cart', cartId: this.lastID });
            }
          }
        );
      }
    }
  );
});

// Update cart item quantity
router.put('/:productId', authenticateToken, (req, res) => {
  const userId = req.user.userId;
  const productId = req.params.productId;
  const { quantity } = req.body;

  db.run(
    'UPDATE cart SET quantity = ? WHERE user_id = ? AND product_id = ?',
    [quantity, userId, productId],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else if (this.changes === 0) {
        res.status(404).json({ error: 'Item not found in cart' });
      } else {
        res.json({ message: 'Cart updated' });
      }
    }
  );
});

// Remove from cart
router.delete('/:productId', authenticateToken, (req, res) => {
  const userId = req.user.userId;
  const productId = req.params.productId;

  db.run(
    'DELETE FROM cart WHERE user_id = ? AND product_id = ?',
    [userId, productId],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else if (this.changes === 0) {
        res.status(404).json({ error: 'Item not found in cart' });
      } else {
        res.json({ message: 'Item removed from cart' });
      }
    }
  );
});

module.exports = router;