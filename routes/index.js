const express = require('express');
const router = express.Router();
const authRoutes = require('./auth');
const orgRoutes = require('./org');
const protectedRoutes = require('./protected');

router.get('/', (req, res) => {
  res.json({ message: 'Welcome to the API' });
});

router.use('/auth', authRoutes);
router.use('/org', orgRoutes);
router.use('/protected', protectedRoutes);

module.exports = router;