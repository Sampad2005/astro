const mongoose = require('mongoose')

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, enum: ['stone', 'service'], default: 'stone' },
    description: { type: String },
    price: { type: Number, default: 0 },
    image: { type: String },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true },
)

module.exports = mongoose.model('Product', productSchema)
