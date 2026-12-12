import { Router } from 'express';
import { db } from '../data/store.js';

const router = Router();

// POST /api/quotes/compare
// Compares quotes for a given productId and order quantity
router.post('/compare', (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const qty = Number(quantity) || 50;

    const products = db.get('products');
    const product = products.find(p => p.id === productId) || products[0];

    const quotes = (product.quotes || []).map(q => {
      const materialCost = q.unitPrice * qty;
      const totalLanded = materialCost + q.deliveryFee;
      return {
        ...q,
        simulatedQty: qty,
        materialCost,
        totalLanded
      };
    });

    res.json({
      success: true,
      productId: product.id,
      productName: product.name,
      unit: product.unit,
      simulatedQty: qty,
      quotes
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/quotes/request-bulk
router.post('/request-bulk', (req, res) => {
  try {
    const { contractorName, phone, materialName, quantity, siteLocation } = req.body;
    const quoteId = `BULK-${Math.floor(100000 + Math.random() * 900000)}`;

    res.status(201).json({
      success: true,
      message: 'Bulk quotation request forwarded to factory yards & logistics dispatchers.',
      quoteRequest: {
        id: quoteId,
        contractorName,
        phone,
        materialName,
        quantity,
        siteLocation,
        status: 'under_review',
        assignedAccountManager: 'Vikram Sharma (+91 98800 11223)',
        createdAt: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
