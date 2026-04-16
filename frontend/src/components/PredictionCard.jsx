import { motion } from 'framer-motion'
import { confidenceColor, mealEmoji, weatherEmoji, formatDateTime } from '../utils/helpers'

export default function PredictionCard({ prediction, index = 0 }) {
  const { day, meal, weather, event, predicted_meals, confidence, confidence_pct, timestamp } = prediction

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ y: -2, boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}
      style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 16, padding: '16px 20px',
        display: 'flex', alignItems: 'center', gap: 16,
        transition: 'all 0.3s',
      }}
    >
      {/* Meal icon */}
      <div style={{
        width: 48, height: 48, borderRadius: 14,
        background: 'rgba(0,229,160,0.1)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 22, flexShrink: 0,
      }}>
        {mealEmoji(meal)}
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span style={{ fontSize: 14, fontWeight: 700 }}>{meal} — {day}</span>
          <span style={{ fontSize: 11, color: 'var(--muted)' }}>
            {weatherEmoji(weather)} {weather}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className={`badge ${event !== 'No' ? 'badge-amber' : 'badge-blue'}`} style={{ fontSize: 10 }}>
            {event !== 'No' ? event : 'No Event'}
          </span>
          {timestamp && (
            <span style={{ fontSize: 11, color: 'var(--muted)' }}>{formatDateTime(timestamp)}</span>
          )}
        </div>
      </div>

      {/* Prediction number */}
      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--accent)', lineHeight: 1 }}>
          {predicted_meals}
        </div>
        <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>meals</div>
        {confidence && (
          <div style={{ fontSize: 11, fontWeight: 600, color: confidenceColor(confidence), marginTop: 2 }}>
            {confidence} {confidence_pct && `(${confidence_pct}%)`}
          </div>
        )}
      </div>
    </motion.div>
  )
}
