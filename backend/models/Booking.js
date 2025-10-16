const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
  tech: { type: mongoose.Schema.Types.ObjectId, ref: 'Technician' },
  service: { type: String, required: true },
  price: { type: Number, required: true },
  address: { type: String, required: true },
  location: { type: { type: String, default: 'Point' }, coordinates: [Number] },
  status: { type: String, enum: ['pending','assigned','in_progress','done','cancelled'], default: 'pending' },
  scheduledAt: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now }
});

bookingSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Booking', bookingSchema);
