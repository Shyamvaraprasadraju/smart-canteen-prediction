import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiBell, FiSun, FiMoon, FiAlertCircle, FiCheck, FiInfo } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  predict: 'AI Demand Prediction',
  analytics: 'Analytics',
  menu: 'Menu Manager',
  settings: 'Settings',
}

export default function Navbar({ page }) {
  const { theme, toggleTheme } = useTheme()
  const [showNotifs, setShowNotifs] = useState(false)
  const notifRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifs(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const NOTIFICATIONS = [
    { id: 1, title: 'Demand Spike Detected', desc: 'Lunch demand is projected to be 15% higher today.', icon: FiAlertCircle, color: '#f59e0b', unread: true },
    { id: 2, title: 'Model Retrained', desc: 'AI model updated with latest weekend data (Accuracy: 94.2%).', icon: FiCheck, color: 'var(--accent)', unread: true },
    { id: 3, title: 'Low Stock Alert', desc: 'Caesar Salad running low. Consider updating menu status.', icon: FiInfo, color: '#ef4444', unread: false },
  ]

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'var(--bg)', borderBottom: '1px solid var(--border)',
        padding: '0 28px', height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        backdropFilter: 'blur(10px)',
      }}
    >
      <div>
        <h2 style={{ fontSize: 18, fontWeight: 700 }}>{PAGE_TITLES[page]}</h2>
        <p style={{ fontSize: 12, color: 'var(--muted)' }}>{today}</p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {/* Notifications */}
        <div ref={notifRef} style={{ position: 'relative' }}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowNotifs(!showNotifs)}
            style={{
              background: showNotifs ? 'var(--surface2)' : 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 10, padding: '8px 10px', cursor: 'pointer',
              color: showNotifs ? 'var(--accent)' : 'var(--muted)',
              display: 'flex', position: 'relative',
              transition: 'all 0.2s'
            }}
            title="Notifications"
          >
            <FiBell size={18} />
            <span style={{
              position: 'absolute', top: 6, right: 6,
              width: 7, height: 7, borderRadius: '50%',
              background: '#ef4444', border: '2px solid var(--bg)'
            }} />
          </motion.button>

          <AnimatePresence>
            {showNotifs && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                style={{
                  position: 'absolute', top: 48, right: 0,
                  width: 320, background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 12, boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                  overflow: 'hidden', zIndex: 100
                }}
              >
                <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={{ fontSize: 14, fontWeight: 700 }}>Notifications</h4>
                  <span style={{ fontSize: 11, color: 'var(--accent)', cursor: 'pointer', fontWeight: 600 }}>Mark all read</span>
                </div>
                <div style={{ maxHeight: 300, overflowY: 'auto' }}>
                  {NOTIFICATIONS.map(n => {
                    const Icon = n.icon
                    return (
                      <div key={n.id} style={{
                        padding: '16px', borderBottom: '1px solid var(--border)',
                        display: 'flex', gap: 12, background: n.unread ? 'rgba(0,0,0,0.1)' : 'transparent',
                        transition: 'background 0.2s', cursor: 'pointer',
                      }} className="table-row">
                        <div style={{
                          width: 36, height: 36, borderRadius: '50%', background: `${n.color}15`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center', color: n.color, flexShrink: 0
                        }}>
                          <Icon size={16} />
                        </div>
                        <div>
                          <h5 style={{ fontSize: 13, fontWeight: 600, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                            {n.title}
                            {n.unread && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' }} />}
                          </h5>
                          <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.4 }}>{n.desc}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
                <div style={{ padding: '10px', textAlign: 'center', borderTop: '1px solid var(--border)', fontSize: 12, color: 'var(--muted)', cursor: 'pointer', fontWeight: 500 }} className="table-row">
                  View full history
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Theme Toggle */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '8px 10px', cursor: 'pointer',
            color: 'var(--muted)', display: 'flex',
          }}
          title="Toggle theme"
        >
          {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
        </motion.button>
      </div>
    </motion.div>
  )
}
