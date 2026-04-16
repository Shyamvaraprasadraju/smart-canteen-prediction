import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMail, FiLock, FiUser, FiAlertCircle } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { Loader } from '../components/Loader'

export default function Login() {
  const { login, register, loading } = useAuth()
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')

  const handle = async () => {
    setError('')
    if (!form.email || !form.password) { setError('Please fill in all fields.'); return }
    if (mode === 'register' && !form.name) { setError('Name is required.'); return }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return }

    const ok = mode === 'login'
      ? await login(form.email, form.password)
      : await register(form.name, form.email, form.password)

    if (!ok) setError('Something went wrong. Please try again.')
  }

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: 20, position: 'relative', overflow: 'hidden',
    }}>
      <div className="mesh-bg" />
      {/* Decorative blobs */}
      {[
        { top: '10%', left: '15%', color: 'rgba(0,229,160,0.07)', size: 400 },
        { bottom: '10%', right: '15%', color: 'rgba(59,130,246,0.07)', size: 350 },
      ].map((b, i) => (
        <div key={i} style={{
          position: 'fixed', width: b.size, height: b.size, borderRadius: '50%',
          background: `radial-gradient(circle, ${b.color} 0%, transparent 70%)`,
          top: b.top, left: b.left, bottom: b.bottom, right: b.right,
          pointerEvents: 'none',
        }} />
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
        style={{ width: '100%', maxWidth: 420, position: 'relative', zIndex: 1 }}
      >
        {/* Logo */}
        <motion.div
          style={{ textAlign: 'center', marginBottom: 32 }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              display: 'inline-flex', width: 68, height: 68, borderRadius: 20,
              background: 'linear-gradient(135deg, var(--accent), #3b82f6)',
              alignItems: 'center', justifyContent: 'center', fontSize: 32, marginBottom: 16,
            }}
          >
            🍽
          </motion.div>
          <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.5px' }}>
            <span className="gradient-text">Smart Canteen</span>
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: 14, marginTop: 4 }}>
            AI-Powered Demand Predictor
          </p>
        </motion.div>

        <motion.div
          className="glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ padding: 32 }}
        >
          {/* Tab switcher */}
          <div style={{
            display: 'flex', gap: 4, marginBottom: 28,
            background: 'var(--surface2)', borderRadius: 10, padding: 4,
          }}>
            {['login', 'register'].map(m => (
              <button
                key={m}
                onClick={() => { setMode(m); setError('') }}
                style={{
                  flex: 1, padding: '8px', borderRadius: 8, border: 'none',
                  cursor: 'pointer', fontFamily: 'Sora, sans-serif', fontWeight: 600,
                  fontSize: 13, transition: 'all 0.2s',
                  background: mode === m ? 'var(--surface)' : 'transparent',
                  color: mode === m ? 'var(--accent)' : 'var(--muted)',
                  boxShadow: mode === m ? '0 2px 8px rgba(0,0,0,0.15)' : 'none',
                }}
              >
                {m === 'login' ? 'Sign In' : 'Register'}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {mode === 'register' && (
              <motion.div
                key="name-field"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                style={{ marginBottom: 16, overflow: 'hidden' }}
              >
                <label style={{ fontSize: 12, fontWeight: 500, display: 'block', marginBottom: 6, color: 'var(--muted)' }}>
                  Full Name
                </label>
                <div style={{ position: 'relative' }}>
                  <FiUser size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
                  <input className="input-field" style={{ paddingLeft: 36 }} placeholder="John Doe"
                    value={form.name} onChange={e => update('name', e.target.value)} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, fontWeight: 500, display: 'block', marginBottom: 6, color: 'var(--muted)' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <FiMail size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
              <input className="input-field" style={{ paddingLeft: 36 }} type="email"
                placeholder="admin@canteen.com" value={form.email}
                onChange={e => update('email', e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handle()} />
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{ fontSize: 12, fontWeight: 500, display: 'block', marginBottom: 6, color: 'var(--muted)' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <FiLock size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
              <input className="input-field" style={{ paddingLeft: 36 }} type="password"
                placeholder="••••••••" value={form.password}
                onChange={e => update('password', e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handle()} />
            </div>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                style={{
                  background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)',
                  borderRadius: 10, padding: '10px 14px', marginBottom: 16,
                  fontSize: 13, color: 'var(--danger)', display: 'flex', gap: 8, alignItems: 'center',
                }}
              >
                <FiAlertCircle size={15} /> {error}
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            whileHover={{ scale: 1.02, boxShadow: '0 8px 24px rgba(0,229,160,0.35)' }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary"
            style={{ width: '100%', padding: '13px', fontSize: 15, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
            onClick={handle}
            disabled={loading}
          >
            {loading ? <Loader size={18} /> : mode === 'login' ? '🔐 Sign In' : '✨ Create Account'}
          </motion.button>

          <p style={{ textAlign: 'center', marginTop: 20, fontSize: 12, color: 'var(--muted)' }}>
            Demo: any email + password (6+ chars)
          </p>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{ textAlign: 'center', marginTop: 24, fontSize: 12, color: 'var(--muted)' }}
        >
          Smart Canteen v1.0 · AI-Powered · Reduce Waste · Serve Better
        </motion.p>
      </motion.div>
    </div>
  )
}
