import { motion } from 'framer-motion'
import { useState } from 'react'
import { ChartCard, MonthlyBarChart, WeeklyLineChart } from '../components/ChartSection'
import { DEMO_ANALYTICS } from '../services/analyticsService'

const { weekly, monthly, kpis } = DEMO_ANALYTICS

const KPI_CARDS = [
  { label: 'Total Meals This Month', value: kpis.totalMeals.toLocaleString(), icon: '🍽', color: 'var(--accent)', change: '+6.2%' },
  { label: 'Avg Daily Demand', value: kpis.avgDaily, icon: '📊', color: '#3b82f6', change: '+3.1%' },
  { label: 'Waste Reduction', value: `${kpis.wasteReduction}%`, icon: '♻️', color: '#a78bfa', change: '+4.5%' },
  { label: 'Prediction Accuracy', value: `${kpis.accuracy}%`, icon: '🎯', color: '#f59e0b', change: '+1.2%' },
]

const INSIGHTS = [
  { icon: '📈', text: 'Friday lunches see 22% higher demand than Monday — schedule extra prep', color: 'var(--accent)' },
  { icon: '🌧', text: 'Rainy days increase indoor dining by 11% on average across all meal times', color: '#3b82f6' },
  { icon: '🎉', text: 'Events boost demand by 28–40%, requires 3 days advance preparation notice', color: '#f59e0b' },
  { icon: '♻️', text: 'Waste decreased 31% since AI predictions — saving ₹12,000/month', color: '#a78bfa' },
  { icon: '🎯', text: 'Model accuracy peaks at 97% for weekday lunches with standard weather', color: '#ec4899' },
]

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('monthly')

  return (
    <div style={{ padding: '28px 28px 40px' }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}
      >
        <div>
          <h3 style={{ fontSize: 18, fontWeight: 700 }}>Demand Analytics</h3>
          <p style={{ fontSize: 13, color: 'var(--muted)' }}>Historical trends and performance metrics</p>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['weekly', 'monthly'].map(t => (
            <motion.button
              key={t}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setTimeRange(t)}
              style={{
                padding: '8px 16px', borderRadius: 8, border: '1px solid var(--border)',
                cursor: 'pointer', fontFamily: 'Sora, sans-serif', fontSize: 13,
                fontWeight: 500, transition: 'all 0.2s',
                background: timeRange === t ? 'var(--accent)' : 'var(--surface)',
                color: timeRange === t ? '#0a0f1e' : 'var(--muted)',
              }}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {KPI_CARDS.map((k, i) => (
          <motion.div
            key={i}
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            style={{ padding: 20 }}
          >
            <div style={{ fontSize: 24, marginBottom: 10 }}>{k.icon}</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: k.color, marginBottom: 2 }}>{k.value}</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 8 }}>{k.label}</div>
            <span className="badge badge-green" style={{ fontSize: 10 }}>{k.change}</span>
          </motion.div>
        ))}
      </div>

      {/* Monthly trend */}
      <ChartCard
        title="Demand vs Waste Trend"
        subtitle="Monthly meal demand and food waste comparison"
        delay={0.2}
      >
        <MonthlyBarChart data={monthly} />
      </ChartCard>

      <div style={{ height: 20 }} />

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <ChartCard title="Weekday Demand Pattern" subtitle="Average meals per weekday" delay={0.3}>
          <WeeklyLineChart data={weekly} />
        </ChartCard>

        {/* AI Insights */}
        <motion.div
          className="glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          style={{ padding: 24 }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>AI-Driven Insights</h3>
          {INSIGHTS.map((ins, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.08 }}
              style={{
                display: 'flex', gap: 12, marginBottom: 12,
                padding: '10px 12px', borderRadius: 10,
                background: `${ins.color}08`, border: `1px solid ${ins.color}15`,
              }}
            >
              <span style={{ fontSize: 18 }}>{ins.icon}</span>
              <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.5 }}>{ins.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
