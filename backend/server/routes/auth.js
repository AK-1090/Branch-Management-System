import express from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const router = express.Router()

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body

  // Check if user exists
  const user = await User.findOne({ email })
  if (!user) {
    return res.status(400).json({ message: 'Invalid email or password' })
  }

  // Check password
  const isMatch = await user.comparePassword(password)
  if (!isMatch) {
    return res.status(400).json({ message: 'Invalid email or password' })
  }

  // Create JWT token
  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )

  res.json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  })
})

// POST /api/auth/register — only for creating first admin
router.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body

  const existingUser = await User.findOne({ email })
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' })
  }

  const user = await User.create({ name, email, password, role })

  res.status(201).json({ message: 'User created successfully', user })
})

export default router