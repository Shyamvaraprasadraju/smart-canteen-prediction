import { motion } from 'framer-motion'

export function Loader({ size = 36, color = 'var(--accent)' }) {
  return (
    <div
      className="loader"
      style={{ width: size, height: size, borderTopColor: color }}
    />
  )
}

export function PageLoader() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--bg)', zIndex: 999, flexDirection: 'column', gap: 16,
      }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        style={{
          width: 48, height: 48, borderRadius: '50%',
          border: '3px solid var(--surface2)',
          borderTopColor: 'var(--accent)',
        }}
      />
      <p style={{ color: 'var(--muted)', fontSize: 14 }}>Loading...</p>
    </motion.div>
  )
}

export function SkeletonCard() {
  return (
    <div
      className="stat-card"
      style={{ minHeight: 120 }}
    >
      {[70, 40, 55].map((w, i) => (
        <div
          key={i}
          className="shimmer-box"
          style={{
            height: i === 0 ? 28 : 14,
            width: `${w}%`,
            marginBottom: 10,
            background: 'linear-gradient(90deg, var(--surface) 25%, var(--surface2) 50%, var(--surface) 75%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.5s infinite',
            borderRadius: 8,
          }}
        />
      ))}
    </div>
  )
}

export default Loader
