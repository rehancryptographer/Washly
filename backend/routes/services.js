const express = require('express');
const router = express.Router();
const Service = require('../models/Service');

// Get all services
router.get('/', async (req,res)=>{
    const services = await Service.find();
    res.json(services);
});

// Seed demo services
router.post('/seed', async (req,res)=>{
    await Service.deleteMany({});
    const data = [
        { name:'Express Wash', price:30, duration:15 },
        { name:'Deep Clean', price:60, duration:45 },
        { name:'Premium Detail', price:100, duration:90 }
    ];
    await Service.insertMany(data);
    res.json({ message:'Services seeded' });
});

module.exports = router;
