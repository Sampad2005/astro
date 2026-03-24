const mongoose = require('mongoose')

const bookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    service: { type: String, required: true },
    message: { type: String },
    appointmentDate: { type: Date },
  },
  { timestamps: true },
)

module.exports = mongoose.model('Booking', bookingSchema)
