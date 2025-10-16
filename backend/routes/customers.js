const express = require('express');
const router = express.Router();
const Customer = require('../models/Customer');

router.post('/', async (req, res) => {
  try {
    const c = new Customer(req.body);
    await c.save();
    res.json(c);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
