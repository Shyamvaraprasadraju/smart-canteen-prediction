import Prediction from '../models/Prediction.js'

export const getAnalytics = async (req, res) => {
  try {
    // Aggregate predictions from DB if available
    const allPreds = await Prediction.find().sort({ createdAt: -1 }).limit(500)

    // If no real data, return demo data
    if (allPreds.length === 0) {
      return res.json(DEMO_ANALYTICS)
    }

    // Group by meal type
    const mealCounts = { Breakfast: 0, Lunch: 0, Dinner: 0 }
    allPreds.forEach(p => { mealCounts[p.meal] = (mealCounts[p.meal] || 0) + 1 })
    const total = Object.values(mealCounts).reduce((a, b) => a + b, 0)

    const mealDist = Object.entries(mealCounts).map(([name, count]) => ({
      name,
      value: Math.round((count / total) * 100),
      color: { Breakfast: '#f59e0b', Lunch: '#00e5a0', Dinner: '#3b82f6' }[name],
    }))

    res.json({ ...DEMO_ANALYTICS, mealDist })
  } catch (err) {
    res.json(DEMO_ANALYTICS)
  }
}

const DEMO_ANALYTICS = {
  weekly: [
    { day: 'Mon', breakfast: 280, lunch: 420, dinner: 310 },
    { day: 'Tue', breakfast: 310, lunch: 460, dinner: 340 },
    { day: 'Wed', breakfast: 295, lunch: 440, dinner: 325 },
    { day: 'Thu', breakfast: 330, lunch: 490, dinner: 360 },
    { day: 'Fri', breakfast: 350, lunch: 510, dinner: 280 },
    { day: 'Sat', breakfast: 200, lunch: 380, dinner: 390 },
    { day: 'Sun', breakfast: 180, lunch: 350, dinner: 420 },
  ],
  monthly: [
    { month: 'Jan', demand: 8200,  waste: 420 },
    { month: 'Feb', demand: 7800,  waste: 380 },
    { month: 'Mar', demand: 9100,  waste: 310 },
    { month: 'Apr', demand: 8700,  waste: 290 },
    { month: 'May', demand: 9400,  waste: 260 },
    { month: 'Jun', demand: 8900,  waste: 230 },
    { month: 'Jul', demand: 7500,  waste: 400 },
    { month: 'Aug', demand: 8300,  waste: 270 },
    { month: 'Sep', demand: 9200,  waste: 220 },
    { month: 'Oct', demand: 9600,  waste: 200 },
    { month: 'Nov', demand: 8800,  waste: 250 },
    { month: 'Dec', demand: 7200,  waste: 480 },
  ],
  mealDist: [
    { name: 'Lunch',     value: 42, color: '#00e5a0' },
    { name: 'Dinner',    value: 31, color: '#3b82f6' },
    { name: 'Breakfast', value: 27, color: '#f59e0b' },
  ],
  kpis: { totalMeals: 9624, avgDaily: 321, wasteReduction: 28, accuracy: 94.2 }
}
