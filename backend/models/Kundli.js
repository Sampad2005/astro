const mongoose = require('mongoose')

const kundliSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    dob: { type: String, required: true },
    tob: { type: String, required: true },
    pob: { type: String, required: true },
    notes: { type: String },
  },
  { timestamps: true },
)

module.exports = mongoose.model('Kundli', kundliSchema)
