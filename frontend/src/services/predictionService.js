import api from './api'

const ML_API_URL = import.meta.env.VITE_ML_API_URL || 'http://localhost:8000'
const GROQ_KEY = import.meta.env.VITE_GROQ_API_KEY

export const predictionService = {
  /**
   * Primary: call Node backend → which proxies to FastAPI ML model
   * Fallback 1: call FastAPI directly
   * Fallback 2: call Groq AI
   */
  async predict(params) {
    // Try Node backend first
    try {
      const res = await api.post('/api/predict', params)
      return res.data
    } catch { }

    // Try FastAPI directly
    try {
      const res = await fetch(`${ML_API_URL}/predict-demand`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params)
      })
      if (res.ok) {
        const data = await res.json()
        return enrichPrediction(data, params)
      }
    } catch { }

    // Fall back to Groq AI
    return await predictWithGroq(params)
  },

  async getHistory() {
    try {
      const res = await api.get('/api/predict/history')
      return res.data
    } catch {
      return []
    }
  }
}

async function predictWithGroq(params) {
  if (!GROQ_KEY) throw new Error('No API key')

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${GROQ_KEY}` },
    body: JSON.stringify({
      model: 'llama3-8b-8192',
      response_format: { type: "json_object" },
      messages: [
        {
          role: 'system', content: `You are a food demand prediction AI for a university canteen. Predict meals to be sold. Return ONLY valid JSON (no markdown):
{
  "predicted_meals": <integer 150-600>,
  "confidence": <"High"|"Medium"|"Low">,
  "confidence_pct": <integer 70-98>,
  "insight": "<one sentence>",
  "tips": ["<tip1>","<tip2>","<tip3>"],
  "breakdown": {"protein":<int>,"veg":<int>,"dessert":<int>}
}
Patterns: Lunch 420-510 weekdays, Breakfast 280-350, Dinner 310-370. Weekends 20% lower. Rain +10%. Events +30%.` },
        { role: 'user', content: `Predict: Day=${params.day}, Meal=${params.meal}, Weather=${params.weather}, Event=${params.event}` }
      ]
    })
  })

  const data = await res.json()
  const text = data.choices?.[0]?.message?.content || '{}'
  return JSON.parse(text.replace(/```json|```/g, '').trim())
}

function enrichPrediction(data, params) {
  return {
    ...data,
    confidence: data.confidence || 'High',
    confidence_pct: data.confidence_pct || 89,
    insight: data.insight || `${params.meal} prediction for ${params.day}.`,
    tips: data.tips || ['Prepare 10% buffer', 'Monitor in real-time', 'Update stock by 7AM'],
    breakdown: data.breakdown || {
      protein: Math.round(data.predicted_meals * 0.45),
      veg: Math.round(data.predicted_meals * 0.35),
      dessert: Math.round(data.predicted_meals * 0.2)
    }
  }
}
