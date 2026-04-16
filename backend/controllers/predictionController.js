import axios from 'axios'
import Prediction from '../models/Prediction.js'

const ML_URL = process.env.ML_API_URL || 'http://localhost:8000'

// Fallback ML model (when Python FastAPI is offline)
function fallbackPredict({ day, meal, weather, event }) {
  const base    = meal === 'Lunch' ? 430 : meal === 'Breakfast' ? 290 : 330
  const wkMult  = ['Saturday', 'Sunday'].includes(day) ? 0.82 : 1
  const rainMult = weather === 'Rainy' ? 1.1 : 1
  const evtMult  = event !== 'No' ? 1.3 : 1
  const noise    = Math.round(Math.random() * 30 - 15)
  const meals    = Math.round(base * wkMult * rainMult * evtMult + noise)
  return {
    predicted_meals: meals,
    confidence: 'Medium',
    confidence_pct: 78,
    insight: `Fallback model: ${meal} on ${day} with ${weather} weather.`,
    tips: ['Prepare 10% buffer stock', 'Monitor real-time demand', 'Update early morning'],
    breakdown: {
      protein: Math.round(meals * 0.45),
      veg:     Math.round(meals * 0.35),
      dessert: Math.round(meals * 0.2),
    }
  }
}

export const predict = async (req, res) => {
  try {
    const { day, meal, weather, event } = req.body
    if (!day || !meal || !weather) return res.status(400).json({ error: 'day, meal, weather are required' })

    let predData

    // Try FastAPI ML model
    try {
      const mlRes = await axios.post(`${ML_URL}/predict-demand`, { day, meal, weather, event: event || 'No' }, { timeout: 5000 })
      predData = mlRes.data
    } catch {
      console.log('⚠️  ML API unavailable, using fallback model')
      predData = fallbackPredict({ day, meal, weather, event: event || 'No' })
    }

    // Save to MongoDB
    try {
      await Prediction.create({
        day, meal, weather, event: event || 'No',
        ...predData,
        createdBy: req.user?.id,
      })
    } catch (dbErr) {
      console.warn('DB save skipped:', dbErr.message)
    }

    res.json(predData)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export const getHistory = async (req, res) => {
  try {
    const history = await Prediction.find({ createdBy: req.user.id })
      .sort({ createdAt: -1 })
      .limit(50)
    res.json(history)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
