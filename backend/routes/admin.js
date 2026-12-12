import { Router } from 'express';
import { db } from '../data/store.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth, requireRole('admin'));

// GET /api/admin/metrics
router.get('/metrics', (req, res) => {
  try {
    const products = db.get('products');
    const suppliers = db.get('suppliers');
    const orders = db.get('orders');
    const pendingSuppliers = db.get('pendingSuppliers');

    res.json({
      success: true,
      metrics: {
        totalGmv: '₹4.82 Crores',
        gmvGrowth: '+24% YoY',
        activeContractors: 2418,
        weeklyContractorSignups: 140,
        activeDepots: suppliers.length,
        pendingDepotReviews: pendingSuppliers.length,
        activeLorries: 124,
        productsCount: products.length,
        ordersCount: orders.length,
        uptime: '99.98%'
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/admin/pending-suppliers
router.get('/pending-suppliers', (req, res) => {
  try {
    const pending = db.get('pendingSuppliers');
    res.json({ success: true, count: pending.length, pendingSuppliers: pending });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/admin/suppliers/:id/approve
router.post('/suppliers/:id/approve', (req, res) => {
  try {
    const pending = db.get('pendingSuppliers');
    const target = pending.find(p => p.id === req.params.id);

    if (!target) {
      return res.status(404).json({ success: false, message: 'Pending supplier not found' });
    }

    // Add to suppliers list
    const suppliers = db.get('suppliers');
    suppliers.push({
      id: `sup-${Date.now()}`,
      name: target.name,
      rating: 5.0,
      reviewCount: 0,
      distance: 12.0,
      location: target.location,
      isVerified: true,
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
      categories: ['Sand & Aggregates', 'Bricks & Blocks'],
      deliveryWindow: 'Same / Next Day',
      deliveryMethod: 'Supplier Lorry Fleet',
      minOrder: '₹10,000',
      activeFleet: '6 Heavy Tippers',
      openOrdersCount: 0,
      totalRevenue: '₹0',
      inventoryCount: 15,
      flatFreightFee: 800,
      deliveryRadius: 20,
      supplierDeliveryEnabled: true
    });
    db.set('suppliers', suppliers);

    // Remove from pending
    const remaining = pending.filter(p => p.id !== req.params.id);
    db.set('pendingSuppliers', remaining);

    res.json({
      success: true,
      message: `Supplier "${target.name}" KYC approved and onboarded to BuildKart marketplace!`
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/admin/suppliers/:id/reject
router.post('/suppliers/:id/reject', (req, res) => {
  try {
    const pending = db.get('pendingSuppliers');
    const remaining = pending.filter(p => p.id !== req.params.id);
    db.set('pendingSuppliers', remaining);

    res.json({
      success: true,
      message: 'Supplier verification request rejected.'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
