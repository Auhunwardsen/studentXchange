// backend/routes/listings.js
const express = require('express');
const multer = require('multer');
const path = require('path');
const db = require('./db');
const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// POST /listings - Create listing with optional image
router.post('/', upload.single('image'), async (req, res) => {
  const { title, description, price, seller_email } = req.body;
  const image_url = req.file ? `/uploads/${req.file.filename}` : null;

  if (!title || !description || !price || !seller_email) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    await db.query(
      'INSERT INTO listings (title, description, price, seller_email, image_url) VALUES (?, ?, ?, ?, ?)',
      [title, description, price, seller_email, image_url]
    );
    res.json({ message: 'Listing created successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating listing' });
  }
});

// GET all listings
router.get('/', async (req, res) => {
  try {
    const [results] = await db.query('SELECT * FROM listings');
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch listings' });
  }
});

// GET /listings/:id - Fetch a single listing
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [results] = await db.query('SELECT * FROM listings WHERE id = ?', [id]);
    if (results.length === 0) return res.status(404).json({ message: 'Listing not found' });
    res.json(results[0]);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch listing' });
  }
});

// DELETE /listings/:id - Delete a listing
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.query('DELETE FROM listings WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Listing not found or already deleted' });
    }
    res.json({ message: 'Listing deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to delete listing' });
  }
});

// Serve static image files
router.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

module.exports = router;
