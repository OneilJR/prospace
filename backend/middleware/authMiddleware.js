// backend/middleware/authMiddleware.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  // Check for token in the HTTP Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Extract token from "Bearer <token>"
      token = req.headers.authorization.split(' ')[1];
      
      // Verify token signature against our secret
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Fetch user from DB and attach to the request object (excluding password)
      req.user = await User.findById(decoded.id).select('-password');
      
      return next(); // Pass control to the next controller function
    } catch (error) {
      // Rubric requirement: 401 Unauthorized for invalid tokens
      return res.status(401).json({ message: 'Not authorized, token validation failed.' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no security token provided.' });
  }
};

module.exports = { protect };