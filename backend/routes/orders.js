import { Router } from 'express';
import { db } from '../data/store.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// GET /api/orders
router.get('/', (req, res) => {
  try {
    const orders = db.get('orders');
    res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/orders/:id
router.get('/:id', (req, res) => {
  try {
    const order = db.get('orders').find(o => o.id === req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/orders (Create Order - Auth Required)
router.post('/', requireAuth, (req, res) => {
  try {
    const { siteAddress, siteContact, items, subtotal, deliveryFee, taxGst, total, paymentMethod } = req.body;
    const orderId = `BK-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const otp = Math.floor(1000 + Math.random() * 9000).toString();

    const newOrder = {
      id: orderId,
      userId: req.user.id,
      customerName: req.user.name,
      createdAt: 'Just now',
      siteAddress: siteAddress || 'Site #42, Indiranagar, Bengaluru / 560038',
      siteContact: siteContact || '+91 98450 12398 (Site Supervisor: Murthy)',
      items: items || [],
      status: 'confirmed',
      subtotal: Number(subtotal) || 29050,
      deliveryFee: Number(deliveryFee) || 450,
      taxGst: Number(taxGst) || 5229,
      total: Number(total) || 34729,
      paymentMethod: paymentMethod || 'Net 15 Days Commercial Credit',
      estimatedArrival: 'Today within 2 - 3 Hours',
      driverName: 'Ramesh Kumar',
      driverPhone: '+91 94481 77312',
      vehicleNumber: 'KA 03 D 7419',
      vehicleType: 'Tata 407 Platform Lorry (4 Tonne)',
      deliveryOtp: otp,
      timeline: [
        {
          status: 'Order Placed',
          time: 'Just now',
          done: true,
          description: 'Digital PO generated with valid GST credit invoice'
        },
        {
          status: 'Yard Confirmed',
          time: 'Pending dispatch',
          done: true,
          description: 'Yard stock reserved and staging for vehicle loading'
        },
        {
          status: 'Preparing & Weighed',
          time: 'Est. 20 mins',
          done: false,
          description: 'Material tare weight certification in progress'
        },
        {
          status: 'Out for Site',
          time: 'Est. 45 mins',
          done: false,
          description: 'Platform lorry will dispatch to site'
        },
        {
          status: 'Delivered on Site',
          time: 'Est. 2 hrs',
          done: false,
          description: `Site engineer will verify seals and give OTP ${otp}`
        }
      ]
    };

    const orders = db.get('orders');
    orders.unshift(newOrder);
    db.set('orders', orders);

    res.status(201).json({ success: true, order: newOrder });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PATCH /api/orders/:id/status (Simulate Status Workflow)
router.patch('/:id/status', (req, res) => {
  try {
    const orders = db.get('orders');
    const idx = orders.findIndex(o => o.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    const order = orders[idx];
    const statusMap = {
      'placed': 'confirmed',
      'confirmed': 'preparing',
      'preparing': 'dispatched',
      'dispatched': 'delivered',
      'delivered': 'delivered'
    };

    const nextStatus = req.body.status || statusMap[order.status] || 'delivered';
    order.status = nextStatus;

    order.timeline = order.timeline.map((step, sIdx) => {
      if (nextStatus === 'confirmed' && sIdx <= 1) return { ...step, done: true };
      if (nextStatus === 'preparing' && sIdx <= 2) return { ...step, done: true };
      if (nextStatus === 'dispatched' && sIdx <= 3) return { ...step, done: true };
      if (nextStatus === 'delivered') return { ...step, done: true };
      return step;
    });

    orders[idx] = order;
    db.set('orders', orders);

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
