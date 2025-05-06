const express = require('express');
const db = require('./db');
const bcrypt = require('bcryptjs');
const router = express.Router();

// DELETE listing by ID
router.delete('/listing/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await db.query('DELETE FROM listings WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Listing not found' });
    }
    res.json({ message: 'Listing deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to delete listing' });
  }
});

// GET all users
router.get('/users', async (req, res) => {
  try {
    const [users] = await db.query('SELECT id, email, isAdmin FROM users');
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch users' });
  }
});

// UPDATE user by ID (email and/or password)
router.put('/users/:id', async (req, res) => {
  const { id } = req.params;
  const { email, password } = req.body;

  try {
    if (!email) return res.status(400).json({ message: 'Email is required' });

    let query = 'UPDATE users SET email = ?';
    let values = [email];

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      query += ', password = ?';
      values.push(hashedPassword);
    }

    query += ' WHERE id = ?';
    values.push(id);

    const [result] = await db.query(query, values);
    res.json({ message: 'User updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update user' });
  }
});

module.exports = router;
