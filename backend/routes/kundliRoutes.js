const express = require('express')
const { createKundliRequest, getKundliRequests } = require('../controllers/kundliController')
const { protect, adminOnly } = require('../middleware/authMiddleware')

const router = express.Router()

router.post('/', createKundliRequest)
router.get('/', protect, adminOnly, getKundliRequests)

module.exports = router
