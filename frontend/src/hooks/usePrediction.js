import { useState } from 'react'
import { predictionService } from '../services/predictionService'
import { useCanteenStore } from './useStore'
import toast from 'react-hot-toast'

export function usePrediction() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const { addPrediction } = useCanteenStore()

  const predict = async (params) => {
    setLoading(true)
    setResult(null)
    try {
      const data = await predictionService.predict(params)
      setResult(data)
      addPrediction({ ...params, ...data, timestamp: new Date().toISOString() })
      return data
    } catch (err) {
      toast.error('Prediction failed. Using fallback model.')
      // Fallback calculation
      const base = params.meal === 'Lunch' ? 430 : params.meal === 'Breakfast' ? 290 : 330
      const eventMult = params.event !== 'No' ? 1.3 : 1
      const rainMult = params.weather === 'Rainy' ? 1.1 : 1
      const wkMult = ['Saturday', 'Sunday'].includes(params.day) ? 0.82 : 1
      const predicted_meals = Math.round(base * eventMult * rainMult * wkMult + (Math.random() * 30 - 15))
      const fallback = {
        predicted_meals,
        confidence: 'Medium',
        confidence_pct: 78,
        insight: `Fallback model used. ${params.meal} on ${params.day}.`,
        tips: ['Prepare 10% buffer', 'Monitor real-time demand', 'Check historical records'],
        breakdown: {
          protein: Math.round(predicted_meals * 0.45),
          veg: Math.round(predicted_meals * 0.35),
          dessert: Math.round(predicted_meals * 0.2)
        }
      }
      setResult(fallback)
      addPrediction({ ...params, ...fallback, timestamp: new Date().toISOString() })
      return fallback
    } finally {
      setLoading(false)
    }
  }

  return { predict, loading, result, setResult }
}
