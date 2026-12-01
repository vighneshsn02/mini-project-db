// ============================================================================
// Authentication Middleware
// Verifies JWT token and extracts user session
// ============================================================================

import jwt from 'jsonwebtoken';
import { memoryStore } from '../config/db.js';

const JWT_SECRET = process.env.JWT_SECRET || 'artisan_market_secret_jwt_key_2026_super_secure';

export const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authentication token missing. Please log in.'
      });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    // Find user in memory store or attach decoded payload
    const user = memoryStore.users.find(u => u.id === decoded.id) || {
      id: decoded.id,
      name: decoded.name,
      email: decoded.email,
      role: decoded.role
    };

    // If user is an artisan, attach linked artisan profile ID
    let artisanId = null;
    if (user.role === 'artisan') {
      const artisan = memoryStore.artisans.find(a => a.user_id === user.id);
      artisanId = artisan ? artisan.id : null;
    }

    req.user = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      artisanId
    };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired session token. Please log in again.'
    });
  }
};

/**
 * Optional Authentication Middleware
 * Populates req.user if a valid token is provided, but does NOT block if token is missing.
 */
export const optionalAuth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const decoded = jwt.verify(token, JWT_SECRET);
      const user = memoryStore.users.find(u => u.id === decoded.id) || decoded;
      let artisanId = null;
      if (user.role === 'artisan') {
        const artisan = memoryStore.artisans.find(a => a.user_id === user.id);
        artisanId = artisan ? artisan.id : null;
      }
      req.user = {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        artisanId
      };
    }
  } catch (err) {
    // Ignore invalid tokens for optional auth and proceed as guest
  }
  next();
};

