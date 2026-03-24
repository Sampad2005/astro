const Product = require('../models/Product')

exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body)
    return res.status(201).json(product)
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

exports.getProducts = async (_req, res) => {
  try {
    const products = await Product.find({ inStock: true }).sort({ createdAt: -1 })
    return res.json(products)
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}
