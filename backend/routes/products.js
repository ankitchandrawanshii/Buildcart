import { Router } from 'express';
import { db } from '../data/store.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

// GET /api/products (supports category, brand, search, maxDistance, inStock, sort)
router.get('/', (req, res) => {
  try {
    const { category, brand, search, maxDistance, inStock, sort } = req.query;
    let products = [...db.get('products')];

    if (category && typeof category === 'string' && category !== 'all') {
      products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (brand && typeof brand === 'string' && brand !== 'all') {
      products = products.filter(p => p.brand.toLowerCase() === brand.toLowerCase());
    }

    if (search && typeof search === 'string' && search.trim() !== '') {
      const q = search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
      );
    }

    if (maxDistance) {
      const dist = Number(maxDistance);
      if (!isNaN(dist)) {
        products = products.filter(p => p.supplierDistance <= dist);
      }
    }

    if (inStock === 'true') {
      products = products.filter(p => p.stock > 0);
    }

    // Sorting
    if (sort === 'price-low') {
      products.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
      products.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      products.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'distance') {
      products.sort((a, b) => a.supplierDistance - b.supplierDistance);
    }

    res.json({ success: true, count: products.length, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/products/trending
router.get('/trending', (req, res) => {
  try {
    const products = db.get('products').filter(p => p.isTrending);
    res.json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/products/:id
router.get('/:id', (req, res) => {
  try {
    const product = db.get('products').find(p => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/products (Supplier Adds New Material)
router.post('/', requireAuth, requireRole('supplier', 'admin'), (req, res) => {
  try {
    const newProduct = {
      id: `prod-${Date.now()}`,
      name: req.body.name,
      brand: req.body.brand || 'Generic Certified',
      category: req.body.category || 'cement',
      price: Number(req.body.price),
      mrp: Number(req.body.mrp) || Number(req.body.price) * 1.1,
      unit: req.body.unit || 'per unit',
      image: req.body.image || 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80',
      supplierId: req.body.supplierId || 'sup-1',
      supplierName: req.body.supplierName || 'Deccan Infra Supplies Ltd.',
      supplierDistance: req.body.supplierDistance || 3.2,
      supplierRating: 4.8,
      supplierReviewCount: 1,
      isVerifiedSupplier: true,
      stock: Number(req.body.stock) || 100,
      moq: Number(req.body.moq) || 10,
      estimatedDelivery: req.body.estimatedDelivery || '2 - 4 Hours',
      deliveryType: req.body.deliveryType || 'both',
      deliveryFee: Number(req.body.deliveryFee) || 450,
      rating: 5.0,
      reviewsCount: 1,
      specs: req.body.specs || { 'Standard': 'BIS Certified', 'Packaging': 'Standard Yard Lot' },
      description: req.body.description || 'Verified construction material from local yard.',
      isTrending: false,
      isQuickDelivery: req.body.isQuickDelivery || false
    };

    const current = db.get('products');
    current.push(newProduct);
    db.set('products', current);

    res.status(201).json({ success: true, product: newProduct });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/products/:id (Update Stock or Price)
router.put('/:id', (req, res) => {
  try {
    const products = db.get('products');
    const idx = products.findIndex(p => p.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    products[idx] = { ...products[idx], ...req.body };
    db.set('products', products);

    res.json({ success: true, product: products[idx] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
