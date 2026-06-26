import express from 'express'
import Customer from '../models/Customer.js'
import protect from '../middleware/auth.js'

const router = express.Router()

// GET /api/customers?branchId=xxx
router.get('/', protect, async (req, res) => {
  const { branchId, status } = req.query

  const filter = {}
  if (branchId) filter.branchId = branchId
  if (status && status !== 'all') filter.status = status

  const customers = await Customer.find(filter).sort({ createdAt: -1 })
  res.json(customers)
})

// POST /api/customers
router.post('/', protect, async (req, res) => {
  const customer = await Customer.create(req.body)
  res.status(201).json(customer)
})

// PUT /api/customers/:id
router.put('/:id', protect, async (req, res) => {
  const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(customer)
})

// DELETE /api/customers/:id
router.delete('/:id', protect, async (req, res) => {
  await Customer.findByIdAndDelete(req.params.id)
  res.json({ message: 'Customer deleted successfully' })
})

export default router