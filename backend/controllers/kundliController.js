const Kundli = require('../models/Kundli')

exports.createKundliRequest = async (req, res) => {
  try {
    const kundliRequest = await Kundli.create(req.body)
    return res.status(201).json(kundliRequest)
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

exports.getKundliRequests = async (_req, res) => {
  try {
    const kundliRequests = await Kundli.find().sort({ createdAt: -1 })
    return res.json(kundliRequests)
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}
