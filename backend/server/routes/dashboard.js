import express from 'express'
import Branch from '../models/Branch.js'
import Customer from '../models/Customer.js'
import protect from '../middleware/auth.js'

const router = express.Router()

// GET /api/dashboard/stats
router.get('/stats', protect, async (req, res) => {
  const totalBranches = await Branch.countDocuments()
  const totalCustomers = await Customer.countDocuments()
  const activeCustomers = await Customer.countDocuments({ status: 'active' })
  const inactiveCustomers = await Customer.countDocuments({ status: 'inactive' })

  // New customers this month
  const startOfMonth = new Date()
  startOfMonth.setDate(1)
  startOfMonth.setHours(0, 0, 0, 0)
  const newThisMonth = await Customer.countDocuments({
    createdAt: { $gte: startOfMonth }
  })

  res.json({
    totalBranches,
    totalCustomers,
    activeCustomers,
    inactiveCustomers,
    totalLoans: 0,       
    newThisMonth
  })
})

// GET /api/dashboard/customers-per-branch
router.get('/customers-per-branch', protect, async (req, res) => {
  const branches = await Branch.find()

  const data = await Promise.all(
    branches.map(async (branch) => {
      const count = await Customer.countDocuments({ branchId: branch._id })
      return {
        name: branch.code,
        customers: count
      }
    })
  )

  res.json(data)
})

// GET /api/dashboard/monthly-registrations
router.get('/monthly-registrations', protect, async (req, res) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

  const currentYear = new Date().getFullYear()

  const data = await Promise.all(
    months.map(async (month, index) => {
      const start = new Date(currentYear, index, 1)
      const end = new Date(currentYear, index + 1, 1)
      const count = await Customer.countDocuments({
        createdAt: { $gte: start, $lt: end }
      })
      return { month, customers: count }
    })
  )

  res.json(data)
})

export default router