const express = require('express');
const multer  = require('multer');
const path    = require('path');
const db      = require('./db');
const router  = express.Router();

// Serve static image files
router.use(
  '/uploads',
  express.static(path.join(__dirname, '..', 'uploads'))
);

// Multer setup for image uploads
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename:    (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

////////////////////////////////////////////////////////////////////////////////
// GET /listings
// Get all listings, optionally filtered by the 'search' query param.
////////////////////////////////////////////////////////////////////////////////
router.get('/', async (req, res) => {
  try {
    const { search } = req.query;
    let query  = 'SELECT * FROM listings';
    let params = [];

    if (search) {
      query += ' WHERE title LIKE ? OR description LIKE ?';
      const term = `%${search}%`;
      params = [term, term];
    }

    const [results] = await db.query(query, params);
    return res.json(results);
  } catch (err) {
    console.error('Error fetching listings:', err);
    return res.status(500).json({ message: 'Failed to fetch listings' });
  }
});

////////////////////////////////////////////////////////////////////////////////
// GET /listings/:id
////////////////////////////////////////////////////////////////////////////////
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [results] = await db.query(
      'SELECT * FROM listings WHERE id = ?',
      [id]
    );
    if (results.length === 0) {
      return res.status(404).json({ message: 'Listing not found' });
    }
    return res.json(results[0]);
  } catch (err) {
    console.error('Error fetching listing:', err);
    return res.status(500).json({ message: 'Failed to fetch listing' });
  }
});

////////////////////////////////////////////////////////////////////////////////
// POST /listings
////////////////////////////////////////////////////////////////////////////////
router.post(
  '/',
  multer({ storage }).single('image'),
  async (req, res) => {
    try {
      const { title, description, price } = req.body;
      const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

      const [result] = await db.query(
        'INSERT INTO listings (title, description, price, image) VALUES (?, ?, ?, ?)',
        [title, description, price, imagePath]
      );
      const inserted = {
        id: result.insertId,
        title,
        description,
        price,
        image: imagePath,
      };
      return res.status(201).json(inserted);
    } catch (err) {
      console.error('Error creating listing:', err);
      return res.status(500).json({ message: 'Failed to create listing' });
    }
  }
);

////////////////////////////////////////////////////////////////////////////////
// PUT /listings/:id
////////////////////////////////////////////////////////////////////////////////
router.put('/:id', async (req, res) => {
  try {
    const { id }                        = req.params;
    const { title, description, price } = req.body;

    const [result] = await db.query(
      'UPDATE listings SET title = ?, description = ?, price = ? WHERE id = ?',
      [title, description, price, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Listing not found' });
    }
    return res.json({ message: 'Listing updated successfully' });
  } catch (err) {
    console.error('Error updating listing:', err);
    return res.status(500).json({ message: 'Failed to update listing' });
  }
});

////////////////////////////////////////////////////////////////////////////////
// DELETE /listings/:id
////////////////////////////////////////////////////////////////////////////////
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query(
      'DELETE FROM listings WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ message: 'Listing not found or already deleted' });
    }
    return res.json({ message: 'Listing deleted successfully' });
  } catch (err) {
    console.error('Error deleting listing:', err);
    return res.status(500).json({ message: 'Failed to delete listing' });
  }
});

////////////////////////////////////////////////////////////////////////////////
// POST /listings/:id/flag
// Flag a listing for review
////////////////////////////////////////////////////////////////////////////////
router.post('/:id/flag', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('UPDATE listings SET isFlagged = 1 WHERE id = ?', [id]);
    res.json({ message: 'Listing flagged for review' });
  } catch (err) {
    console.error('Error flagging listing:', err);
    res.status(500).json({ message: 'Failed to flag listing' });
  }
});

////////////////////////////////////////////////////////////////////////////////
// POST /listings/:id/clear-flag
// Clear the flag from a listing
////////////////////////////////////////////////////////////////////////////////
router.post('/:id/clear-flag', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('UPDATE listings SET isFlagged = 0 WHERE id = ?', [id]);
    res.json({ message: 'Listing flag cleared' });
  } catch (err) {
    console.error('Error clearing flag:', err);
    res.status(500).json({ message: 'Failed to clear listing flag' });
  }
});

////////////////////////////////////////////////////////////////////////////////
// POST /listings/purchase
// Body: { listingId }
// Deletes the listing (simulating a purchase) and returns a success message.
////////////////////////////////////////////////////////////////////////////////
router.post('/purchase', async (req, res) => {
  try {
    const { listingId } = req.body;
    if (!listingId) {
      return res.status(400).json({ message: 'Missing listingId' });
    }

    const [result] = await db.query(
      'DELETE FROM listings WHERE id = ?',
      [listingId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Listing not found or already sold' });
    }

    return res.json({ message: 'Purchase completed successfully' });
  } catch (err) {
    console.error('Error during purchase:', err);
    return res.status(500).json({ message: 'Failed to complete purchase' });
  }
});

module.exports = router;
