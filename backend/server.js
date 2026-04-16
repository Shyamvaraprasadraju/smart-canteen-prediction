import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'

import authRoutes       from './routes/authRoutes.js'
import predictionRoutes from './routes/predictionRoutes.js'
import menuRoutes       from './routes/menuRoutes.js'
import analyticsRoutes  from './routes/analyticsRoutes.js'

dotenv.config()

const app  = express()
const PORT = process.env.PORT || 5000

/* ── Middleware ── */
app.use(helmet())
app.use(cors({ origin: ['http://localhost:3000', 'http://localhost:5173'], credentials: true }))
app.use(morgan('dev'))
app.use(express.json({ limit: '10mb' }))

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200, message: 'Too many requests' })
app.use('/api/', limiter)

/* ── Routes ── */
app.use('/api/auth',      authRoutes)
app.use('/api/predict',   predictionRoutes)
app.use('/api/menu',      menuRoutes)
app.use('/api/analytics', analyticsRoutes)

app.get('/api/health', (_, res) => res.json({ status: 'OK', timestamp: new Date().toISOString() }))

/* ── 404 & Error Handlers ── */
app.use((req, res) => res.status(404).json({ error: 'Route not found' }))
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' })
})

/* ── Database & Start ── */
const start = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/smart-canteen')
    console.log('✅ MongoDB connected')
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`))
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message)
    console.log('📌 Starting server without database (demo mode)...')
    app.listen(PORT, () => console.log(`🚀 Server (demo mode) on http://localhost:${PORT}`))
  }
}

start()
