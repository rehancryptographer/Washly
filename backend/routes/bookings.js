const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Technician = require('../models/Technician');
const Customer = require('../models/Customer');

// Create booking: expects { customer: {name,phone,email}, service, price, address, location: [lng,lat] }
router.post('/', async (req, res) => {
  try {
    const { customer, service, price, address, location } = req.body;
    // Save or reuse customer (simple create every time for demo)
    const c = new Customer(customer || {});
    await c.save();

    // Find nearest active technician (within 10km) using geospatial query
    let tech = await Technician.findOne({ active: true, location: { $nearSphere: { $geometry: { type: 'Point', coordinates: location }, $maxDistance: 10000 } } });

    const booking = new Booking({
      customer: c._id,
      tech: tech?._id || null,
      service,
      price,
      address,
      location: { type: 'Point', coordinates: location },
      status: tech ? 'assigned' : 'pending'
    });
    await booking.save();

    // If technician assigned, (in real app) send push notification. Here we simply return.
    const populated = await booking.populate('customer tech');
    res.json(populated);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// List bookings
router.get('/', async (req, res) => {
  try {
    const items = await Booking.find({}).populate('customer tech').sort({ createdAt: -1 }).limit(200);
    res.json(items);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
