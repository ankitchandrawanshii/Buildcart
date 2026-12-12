import { verifyToken } from '../utils/cryptoAuth.js';
import { db } from '../data/store.js';

/**
 * Require a valid Bearer JWT token. Attaches sanitized user to req.user.
 */
export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required. Please sign in to continue.'
    });
  }

  const payload = verifyToken(token);
  if (!payload) {
    return res.status(401).json({
      success: false,
      message: 'Session expired or invalid. Please sign in again.'
    });
  }

  const users = db.get('users');
  const foundUser = users.find((u) => u.id === payload.sub);
  if (!foundUser) {
    return res.status(401).json({
      success: false,
      message: 'User account no longer exists. Please sign in again.'
    });
  }

  req.user = {
    id: foundUser.id,
    name: foundUser.name,
    emailOrPhone: foundUser.emailOrPhone,
    role: foundUser.role,
    phone: foundUser.phone,
    gstin: foundUser.gstin
  };

  next();
}

/**
 * Require req.user to have one of the allowed roles.
 */
export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.'
      });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Required role: ${allowedRoles.join(' or ')}.`
      });
    }
    next();
  };
}
