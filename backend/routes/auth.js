import { Router } from 'express';

const router = Router();

// POST /api/auth/login
router.post('/login', (req, res) => {
  try {
    const { identifier, password, role } = req.body;
    const userRole = role || 'customer';

    res.json({
      success: true,
      message: `Successfully logged in as ${userRole.toUpperCase()}`,
      user: {
        id: `usr-${Date.now()}`,
        name: userRole === 'customer' 
          ? 'Shree Krishna Constructions' 
          : (userRole === 'supplier' ? 'Deccan Infra Depot' : (userRole === 'driver' ? 'Ramesh Kumar' : 'System Administrator')),
        role: userRole,
        identifier: identifier || 'contractor@site.com',
        token: `bkt_jwt_${Math.random().toString(36).substring(2)}`
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/auth/register
router.post('/register', (req, res) => {
  try {
    const { companyName, gstin, phone, role } = req.body;
    const userRole = role || 'customer';

    res.status(201).json({
      success: true,
      message: `Registered ${companyName || 'Construction Account'} successfully.`,
      user: {
        id: `usr-${Date.now()}`,
        name: companyName || 'New Construction Partner',
        role: userRole,
        gstin: gstin || '29AABCU9603R1ZM',
        phone: phone || '+91 98450 12398',
        token: `bkt_jwt_${Math.random().toString(36).substring(2)}`
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
