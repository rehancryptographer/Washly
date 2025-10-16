const mongoose = require('mongoose');

const techSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String },
  vehicle: { type: String },
  location: {
    type: { type: String, default: 'Point' },
    coordinates: { type: [Number], default: [ -83.0458, 42.3314 ] } // [lng, lat]
  },
  active: { type: Boolean, default: true }
});

techSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Technician', techSchema);
