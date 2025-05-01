const express = require('express');
const cors = require('cors');
const app = express();

const authRoutes = require('./auth');
const listingRoutes = require('./listings');
const adminRoutes = require('./admin');

app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/listings', listingRoutes);
app.use('/admin', adminRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
