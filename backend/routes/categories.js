import { Router } from 'express';
import { db } from '../data/store.js';

const router = Router();

// GET /api/categories
router.get('/', (req, res) => {
  try {
    const categories = db.get('categories');
    res.json({ success: true, categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
