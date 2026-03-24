const express = require('express')
const { createBooking, getBookings } = require('../controllers/bookingController')
const { protect, adminOnly } = require('../middleware/authMiddleware')

const router = express.Router()

router.post('/', createBooking)
router.get('/', protect, adminOnly, getBookings)

module.exports = router
