const express = require('express');
const multer = require('multer');
const path = require('path');
const db = require('./db');
const router = express.Router();

// Serve static image files
router.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Multer setup for image uploads
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

/**
 * POST /listings
 * Create a new listing
 */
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

/**
 * GET /listings
 * Get all listings
 */
router.get('/', async (req, res) => {
  try {
    const [results] = await db.query('SELECT * FROM listings');
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch listings' });
  }
});

/**
 * GET /listings/:id
 * Get a specific listing
 */
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [results] = await db.query('SELECT * FROM listings WHERE id = ?', [id]);
    if (results.length === 0) return res.status(404).json({ message: 'Listing not found' });
    res.json(results[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch listing' });
  }
});

/**
 * PUT /listings/:id
 * Update a listing
 */
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { title, price, seller_email } = req.body;

  if (!title || !price || !seller_email) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    const [result] = await db.query(
      'UPDATE listings SET title = ?, price = ?, seller_email = ? WHERE id = ?',
      [title, price, seller_email, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    res.json({ message: 'Listing updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update listing' });
  }
});

/**
 * DELETE /listings/:id
 * Delete a listing
 */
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

/**
 * POST /listings/:id/flag
 * Flag a listing for review
 */
router.post('/:id/flag', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('UPDATE listings SET isFlagged = 1 WHERE id = ?', [id]);
    res.json({ message: 'Listing flagged for review' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to flag listing' });
  }
});

/**
 * POST /listings/:id/clear-flag
 * Clear the flag from a listing
 */
router.post('/:id/clear-flag', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('UPDATE listings SET isFlagged = 0 WHERE id = ?', [id]);
    res.json({ message: 'Listing flag cleared' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to clear flag' });
  }
});

module.exports = router;
