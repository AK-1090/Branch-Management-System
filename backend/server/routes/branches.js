import express from 'express'
import Branch from '../models/Branch.js'
import protect from '../middleware/auth.js'

const router = express.Router()

// GET /api/branches — get all branches
router.get('/', protect, async (req, res) => {
  const branches = await Branch.find().sort({ createdAt: -1 })
  res.json(branches)
})

// GET /api/branches/:id — get single branch
router.get('/:id', protect, async (req, res) => {
  const branch = await Branch.findById(req.params.id)
  if (!branch) {
    return res.status(404).json({ message: 'Branch not found' })
  }
  res.json(branch)
})

// POST /api/branches — create branch
router.post('/', protect, async (req, res) => {
  const branch = await Branch.create(req.body)
  res.status(201).json(branch)
})

// PUT /api/branches/:id — update branch
router.put('/:id', protect, async (req, res) => {
  const branch = await Branch.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(branch)
})

// DELETE /api/branches/:id — delete branch
router.delete('/:id', protect, async (req, res) => {
  await Branch.findByIdAndDelete(req.params.id)
  res.json({ message: 'Branch deleted successfully' })
})

export default router