import { motion } from 'framer-motion'
import { WeeklyAreaChart, MealPieChart, ChartCard } from '../components/ChartSection'
import { DEMO_ANALYTICS } from '../services/analyticsService'

const WEEKLY_DATA = DEMO_ANALYTICS.weekly
const MEAL_PIE = DEMO_ANALYTICS.mealDist

const RECENT_PREDS = [
  { meal: 'Lunch', day: 'Tuesday', weather: 'Sunny', event: 'No', pred: 492, actual: 488 },
  { meal: 'Dinner', day: 'Monday', weather: 'Rainy', event: 'No', pred: 330, actual: 318 },
  { meal: 'Breakfast', day: 'Monday', weather: 'Cloudy', event: 'No', pred: 295, actual: 310 },
  { meal: 'Lunch', day: 'Sunday', weather: 'Sunny', event: 'Fest', pred: 520, actual: 514 },
]

const TOP_MEALS = [
  { name: 'Grilled Chicken Rice', pct: 92, color: 'var(--accent)' },
  { name: 'Pancake Stack', pct: 88, color: '#f59e0b' },
  { name: 'Fish Tacos', pct: 85, color: '#3b82f6' },
  { name: 'Beef Stew', pct: 82, color: '#a78bfa' },
  { name: 'Veggie Pasta', pct: 78, color: '#ec4899' },
]

function StatCard({ icon, label, value, sub, color, delay }) {
  return (
    <motion.div
      className="stat-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -4 }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: `${color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', color, fontSize: 20 }}>
          {icon}
        </div>
        <span className="badge badge-green" style={{ fontSize: 10 }}>↑ Live</span>
      </div>
      <div style={{ fontSize: 30, fontWeight: 800, marginBottom: 4, letterSpacing: '-0.5px' }}>{value}</div>
      <div style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 8 }}>{label}</div>
      {sub && <div style={{ fontSize: 12, color }}>{sub}</div>}
    </motion.div>
  )
}

export default function Dashboard() {
  return (
    <div style={{ padding: '28px 28px 40px' }}>
      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 28 }}>
        <StatCard icon="☀️" label="Breakfast Predicted" value="312" sub="+8% vs yesterday" color="#f59e0b" delay={0.05} />
        <StatCard icon="🍱" label="Lunch Predicted" value="487" sub="+12% vs yesterday" color="var(--accent)" delay={0.1} />
        <StatCard icon="🌙" label="Dinner Predicted" value="341" sub="+5% vs yesterday" color="#3b82f6" delay={0.15} />
        <StatCard icon="♻️" label="Waste Reduced" value="23%" sub="Goal: 30% by Q4" color="#a78bfa" delay={0.2} />
      </div>

      {/* Charts row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, marginBottom: 20 }}>
        <ChartCard title="Weekly Demand Overview" subtitle="Meals served per day this week" badge="This Week" delay={0.25}>
          <WeeklyAreaChart data={WEEKLY_DATA} />
        </ChartCard>

        <ChartCard title="Meal Distribution" subtitle="Monthly breakdown by meal type" delay={0.3}>
          <MealPieChart data={MEAL_PIE} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 16 }}>
            {MEAL_PIE.map(m => (
              <div key={m.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: m.color }} />
                  <span style={{ fontSize: 13, color: 'var(--muted)' }}>{m.name}</span>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700 }}>{m.value}%</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Charts row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Top meals */}
        <motion.div
          className="glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          style={{ padding: 24 }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Top Performing Meals</h3>
          {TOP_MEALS.map(m => (
            <div key={m.name} style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                <span>{m.name}</span>
                <span style={{ color: m.color, fontWeight: 700 }}>{m.pct}%</span>
              </div>
              <div className="progress-bar">
                <motion.div
                  className="progress-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${m.pct}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  style={{ background: m.color }}
                />
              </div>
            </div>
          ))}
        </motion.div>

        {/* Recent predictions */}
        <motion.div
          className="glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{ padding: 24 }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Recent AI Predictions</h3>
          {RECENT_PREDS.map((r, i) => {
            const accuracy = Math.round((1 - Math.abs(r.pred - r.actual) / r.actual) * 100)
            return (
              <div key={i} className="table-row" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontSize: 16 }}>{r.meal === 'Breakfast' ? '☀️' : r.meal === 'Lunch' ? '🍱' : '🌙'}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{r.meal} — {r.day}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{r.weather} · {r.event === 'No' ? 'No Event' : r.event}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent)' }}>{r.pred}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>actual: {r.actual}</div>
                </div>
                <span style={{
                  fontSize: 11, fontWeight: 700, minWidth: 38, textAlign: 'center',
                  padding: '3px 6px', borderRadius: 6,
                  background: accuracy >= 95 ? 'rgba(0,229,160,0.1)' : 'rgba(245,158,11,0.1)',
                  color: accuracy >= 95 ? 'var(--accent)' : '#f59e0b',
                }}>
                  {accuracy}%
                </span>
              </div>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}
