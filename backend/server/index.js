import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'

// Routes
import authRoutes from './routes/auth.js'
import branchRoutes from './routes/branches.js'
import customerRoutes from './routes/customers.js'
import dashboardRoutes from './routes/dashboard.js'

// Load .env variables
dotenv.config()

const app = express()

// Middlewares
app.use(cors())                  // allows React to call this server
app.use(express.json())          // allows reading JSON from request body

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/branches', branchRoutes)
app.use('/api/customers', customerRoutes)
app.use('/api/dashboard', dashboardRoutes)

// Test route — just to check server is running
app.get('/', (req, res) => {
  res.json({ message: 'Bank API is running' })
})

// Connect to MongoDB then start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected ✅')
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT} ✅`)
    })
  })
  .catch((err) => {
    console.log('MongoDB connection failed ❌', err.message)
  })