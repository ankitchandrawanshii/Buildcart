import { Router } from 'express';
import { db } from '../data/store.js';
import { hashPassword, verifyPassword, signToken } from '../utils/cryptoAuth.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

function sanitizeUser(u) {
  return {
    id: u.id,
    name: u.name,
    emailOrPhone: u.emailOrPhone,
    role: u.role,
    phone: u.phone || '',
    gstin: u.gstin || ''
  };
}

// POST /api/auth/register
router.post('/register', (req, res) => {
  try {
    const { name, companyName, emailOrPhone, password, role, phone, gstin } = req.body;
    const displayName = (name || companyName || '').trim();
    const identifier = (emailOrPhone || '').trim().toLowerCase();

    if (!displayName) {
      return res.status(400).json({ success: false, message: 'Please enter your name or company name.' });
    }
    if (!identifier) {
      return res.status(400).json({ success: false, message: 'Please enter an email address or mobile number.' });
    }
    if (!password || String(password).length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long.' });
    }

    const allowedRoles = ['customer', 'supplier', 'driver'];
    const userRole = allowedRoles.includes(role) ? role : 'customer';

    const users = db.get('users');
    const exists = users.some((u) => u.emailOrPhone.toLowerCase() === identifier);
    if (exists) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email or mobile number already exists. Please sign in.'
      });
    }

    const newUser = {
      id: `usr-${Date.now()}`,
      name: displayName,
      emailOrPhone: identifier,
      passwordHash: hashPassword(password),
      role: userRole,
      phone: phone || '',
      gstin: gstin || '',
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    db.set('users', users);

    const token = signToken(newUser);
    res.status(201).json({
      success: true,
      message: `Account created! Welcome to BuildKart, ${newUser.name}.`,
      token,
      user: sanitizeUser(newUser)
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/auth/login
router.post('/login', (req, res) => {
  try {
    const { emailOrPhone, identifier, password } = req.body;
    const loginId = (emailOrPhone || identifier || '').trim().toLowerCase();

    if (!loginId || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please enter both email/mobile and password.'
      });
    }

    const users = db.get('users');
    const user = users.find((u) => u.emailOrPhone.toLowerCase() === loginId);

    if (!user || !verifyPassword(password, user.passwordHash)) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email/mobile or password.'
      });
    }

    const token = signToken(user);
    res.json({
      success: true,
      message: `Welcome back, ${user.name}!`,
      token,
      user: sanitizeUser(user)
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/auth/me
router.get('/me', requireAuth, (req, res) => {
  res.json({
    success: true,
    user: req.user
  });
});

export default router;
