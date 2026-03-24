const express = require('express')
const { createProduct, getProducts } = require('../controllers/productController')
const { protect, adminOnly } = require('../middleware/authMiddleware')

const router = express.Router()

router.get('/', getProducts)
router.post('/', protect, adminOnly, createProduct)

module.exports = router
