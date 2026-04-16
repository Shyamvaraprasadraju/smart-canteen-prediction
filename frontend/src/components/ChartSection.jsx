import { motion } from 'framer-motion'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="tooltip-custom" style={{ padding: '12px 16px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10 }}>
      <p style={{ fontWeight: 600, marginBottom: 8, color: 'var(--text)', fontSize: 13 }}>{label}</p>
      {payload.map((entry, i) => (
        <p key={i} style={{ color: entry.color, fontSize: 12, marginBottom: 3 }}>
          {entry.name}: <strong>{entry.value}</strong>
        </p>
      ))}
    </div>
  )
}

export function WeeklyAreaChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data}>
        <defs>
          {[['bfGrad', '#f59e0b'], ['lnGrad', 'var(--accent)'], ['dnGrad', '#3b82f6']].map(([id, c]) => (
            <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={c} stopOpacity={0.3} />
              <stop offset="95%" stopColor={c} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis dataKey="day" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Area type="monotone" dataKey="breakfast" name="Breakfast" stroke="#f59e0b" fill="url(#bfGrad)" strokeWidth={2} dot={{ fill: '#f59e0b', r: 3 }} />
        <Area type="monotone" dataKey="lunch" name="Lunch" stroke="var(--accent)" fill="url(#lnGrad)" strokeWidth={2} dot={{ fill: 'var(--accent)', r: 3 }} />
        <Area type="monotone" dataKey="dinner" name="Dinner" stroke="#3b82f6" fill="url(#dnGrad)" strokeWidth={2} dot={{ fill: '#3b82f6', r: 3 }} />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function MonthlyBarChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="month" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Bar dataKey="demand" name="Meals Demand" fill="var(--accent)" radius={[4, 4, 0, 0]} />
        <Bar dataKey="waste" name="Food Waste" fill="#ef4444" radius={[4, 4, 0, 0]} opacity={0.7} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function MealPieChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={160}>
      <PieChart>
        <Pie
          data={data} cx="50%" cy="50%"
          innerRadius={45} outerRadius={70}
          paddingAngle={4} dataKey="value"
          animationBegin={0} animationDuration={1200}
        >
          {data.map((entry, i) => <Cell key={i} fill={entry.color} />)}
        </Pie>
        <Tooltip formatter={val => `${val}%`} />
      </PieChart>
    </ResponsiveContainer>
  )
}

export function WeeklyLineChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis dataKey="day" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Line type="monotone" dataKey="lunch" name="Lunch" stroke="var(--accent)" strokeWidth={2.5} dot={{ fill: 'var(--accent)', r: 4 }} />
        <Line type="monotone" dataKey="dinner" name="Dinner" stroke="#3b82f6" strokeWidth={2.5} dot={{ fill: '#3b82f6', r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  )
}

// Animated chart wrapper
export function ChartCard({ title, subtitle, badge, children, delay = 0 }) {
  return (
    <motion.div
      className="glass-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      style={{ padding: 24 }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 2 }}>{title}</h3>
          {subtitle && <p style={{ fontSize: 12, color: 'var(--muted)' }}>{subtitle}</p>}
        </div>
        {badge && <span className="badge badge-green">{badge}</span>}
      </div>
      {children}
    </motion.div>
  )
}
