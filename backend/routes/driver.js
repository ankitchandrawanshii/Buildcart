import { Router } from 'express';
import { db } from '../data/store.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

// GET /api/driver/trip
router.get('/trip', (req, res) => {
  try {
    let trip = db.get('driverTrip');
    if (!trip.checkpoints) {
      trip = {
        ...trip,
        progressPercent: trip.progressPercent ?? 45,
        speedKmH: trip.speedKmH ?? 38,
        etaMinutes: trip.etaMinutes ?? 18,
        distanceRemainingKm: trip.distanceRemainingKm ?? 2.8,
        totalDistanceKm: 8.6,
        trafficStatus: 'Moderate Moving Traffic (38 km/h)',
        checkpoints: [
          { id: 1, name: 'Deccan Silo Depot Yard (Bay #3)', status: 'completed', time: '10:15 AM', desc: 'Loaded & sealed' },
          { id: 2, name: 'Electronic City Weighbridge (#WB-8812)', status: 'completed', time: '10:28 AM', desc: 'Tare certified: 11,480 kg gross' },
          { id: 3, name: 'Silk Board / Outer Ring Road Flyover', status: 'in_transit', time: '10:42 AM', desc: 'GPS active, moving at 38 km/h' },
          { id: 4, name: 'Prestige Site Gate #2 (Indiranagar)', status: 'pending', time: 'Est. 11:00 AM', desc: 'Crane pit ready for unloading' }
        ]
      };
      db.set('driverTrip', trip);
    }
    res.json({ success: true, trip });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/driver/telemetry (Simulate or update GPS telemetry)
router.post('/telemetry', (req, res) => {
  try {
    const { progressPercent, speedKmH, etaMinutes, status } = req.body;
    const trip = db.get('driverTrip');

    if (progressPercent !== undefined) trip.progressPercent = Math.min(100, Math.max(0, Number(progressPercent)));
    if (speedKmH !== undefined) trip.speedKmH = Number(speedKmH);
    if (etaMinutes !== undefined) trip.etaMinutes = Number(etaMinutes);
    if (status) trip.status = status;

    if (trip.progressPercent >= 100) {
      trip.distanceRemainingKm = 0;
      trip.etaMinutes = 0;
      trip.speedKmH = 0;
      trip.status = 'arrived_at_gate';
    } else {
      trip.distanceRemainingKm = Number(((1 - trip.progressPercent / 100) * 8.6).toFixed(1));
    }

    db.set('driverTrip', trip);
    res.json({ success: true, trip });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/driver/verify-otp
router.post('/verify-otp', requireAuth, requireRole('driver', 'admin'), (req, res) => {
  try {
    const { otp, photoCaptured } = req.body;
    const trip = db.get('driverTrip');

    if (otp !== trip.otp) {
      return res.status(400).json({
        success: false,
        message: 'Invalid OTP! Please request 4-digit OTP 4829 from the site supervisor.'
      });
    }

    trip.status = 'delivered';
    trip.progressPercent = 100;
    trip.speedKmH = 0;
    trip.etaMinutes = 0;
    trip.distanceRemainingKm = 0;
    trip.deliveredAt = new Date().toISOString();
    trip.photoProof = photoCaptured ? 'Verified on-site unloading photo logged' : 'Digital OTP verified';

    db.set('driverTrip', trip);

    // Also update matching orders
    const orders = db.get('orders');
    if (orders.length > 0) {
      orders[0].status = 'delivered';
      orders[0].timeline = orders[0].timeline.map(t => ({ ...t, done: true }));
      db.set('orders', orders);
    }

    res.json({
      success: true,
      message: 'Trip delivered and signed off digitally. Freight credited to driver account.',
      trip
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
