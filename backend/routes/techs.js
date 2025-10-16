const express = require('express');
const router = express.Router();
const Technician = require('../models/Technician');

// Seed some demo technicians
router.post('/seed', async (req, res) => {
  try {
    await Technician.deleteMany({});
    const list = [
      { name: 'Ali', phone: '313-555-0101', vehicle: 'Van 1', location: { coordinates: [-83.0458, 42.3314] } },
      { name: 'Sara', phone: '313-555-0102', vehicle: 'Van 2', location: { coordinates: [-83.0258, 42.3414] } }
    ];
    const docs = await Technician.insertMany(list);
    res.json(docs);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Get all techs
router.get('/', async (req, res) => {
  try {
    const techs = await Technician.find({});
    res.json(techs);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
