import { Router } from 'express';
import { db } from '../data/store.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

// GET /api/suppliers
router.get('/', (req, res) => {
  try {
    const { maxDistance } = req.query;
    let suppliers = [...db.get('suppliers')];

    if (maxDistance) {
      const dist = Number(maxDistance);
      if (!isNaN(dist)) {
        suppliers = suppliers.filter(s => s.distance <= dist);
      }
    }

    res.json({ success: true, count: suppliers.length, suppliers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/suppliers/:id
router.get('/:id', (req, res) => {
  try {
    const supplier = db.get('suppliers').find(s => s.id === req.params.id);
    if (!supplier) {
      return res.status(404).json({ success: false, message: 'Supplier depot not found' });
    }
    res.json({ success: true, supplier });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/suppliers/:id/settings
router.put('/:id/settings', requireAuth, requireRole('supplier', 'admin'), (req, res) => {
  try {
    const suppliers = db.get('suppliers');
    const idx = suppliers.findIndex(s => s.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Supplier depot not found' });
    }

    const { deliveryRadius, flatFreightFee, supplierDeliveryEnabled } = req.body;
    if (deliveryRadius !== undefined) suppliers[idx].deliveryRadius = Number(deliveryRadius);
    if (flatFreightFee !== undefined) suppliers[idx].flatFreightFee = Number(flatFreightFee);
    if (supplierDeliveryEnabled !== undefined) suppliers[idx].supplierDeliveryEnabled = Boolean(supplierDeliveryEnabled);

    db.set('suppliers', suppliers);
    res.json({ success: true, supplier: suppliers[idx] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
