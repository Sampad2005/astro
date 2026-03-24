const Booking = require('../models/Booking')

exports.createBooking = async (req, res) => {
  try {
    const booking = await Booking.create(req.body)
    return res.status(201).json(booking)
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

exports.getBookings = async (_req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 })
    return res.json(bookings)
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}
