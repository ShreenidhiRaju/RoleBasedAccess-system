const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(400).json({ message: 'Invalid token.' });
  }
};

const checkOrganization = (req, res, next) => {
  const { organizationId } = req.params; // Assuming org ID is in params for resources

  if (req.user.organizationId.toString() !== organizationId) {
    return res.status(403).json({ message: 'Access denied. Wrong organization.' });
  }

  next();
};

module.exports = { verifyToken, checkOrganization };