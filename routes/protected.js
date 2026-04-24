const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { checkRole } = require('../middleware/role');

router.get('/profile', verifyToken, (req, res) => {
  res.json({
    userId: req.user.userId,
    organizationId: req.user.organizationId,
    role: req.user.role
  });
});

router.get('/admin', verifyToken, checkRole('admin'), (req, res) => {
  res.json({ message: 'Welcome, admin!' });
});

module.exports = router;