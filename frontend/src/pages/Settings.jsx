import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiCheck } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import ThemeToggle from '../components/ThemeToggle'
import toast from 'react-hot-toast'

const ACCENT_COLORS = ['#00e5a0', '#3b82f6', '#f59e0b', '#ec4899', '#a78bfa']

export default function Settings() {
  const { user } = useAuth()
  const [profile, setProfile] = useState({
    name: user?.name || 'Canteen Admin',
    email: user?.email || 'admin@canteen.com',
    phone: '+91 98765 43210',
    canteen: 'Central University Canteen',
  })
  const [notifs, setNotifs] = useState({ email: true, push: false, weekly: true, alerts: true })
  const [saving, setSaving] = useState(false)
  const { accent: selectedAccent, setAccent: setSelectedAccent } = useTheme()

  const saveProfile = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 700))
    setSaving(false)
    toast.success('Profile saved successfully!')
  }

  const up = (k, v) => setProfile(p => ({ ...p, [k]: v }))

  const SYS_INFO = [
    { label: 'Model Version', value: 'RandomForest v2.4' },
    { label: 'Last Training', value: 'March 8, 2026' },
    { label: 'Accuracy Score', value: '94.2%' },
    { label: 'Dataset Size', value: '12,480 records' },
    { label: 'ML API Status', value: '✅ Online' },
    { label: 'Node API Status', value: '✅ Online' },
    { label: 'MongoDB Status', value: '✅ Connected' },
  ]

  return (
    <div style={{ padding: '28px 28px 40px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Profile card */}
        <motion.div
          className="glass-card"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ padding: 28 }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Profile Settings</h3>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              style={{
                width: 76, height: 76, borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--accent), #3b82f6)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 30, fontWeight: 800, marginBottom: 10, cursor: 'pointer',
              }}
            >
              {profile.name?.[0] || 'A'}
            </motion.div>
            <div style={{ fontSize: 14, color: 'var(--muted)' }}>Canteen Manager</div>
          </div>

          {[
            { label: 'Full Name', key: 'name', type: 'text' },
            { label: 'Email Address', key: 'email', type: 'email' },
            { label: 'Phone Number', key: 'phone', type: 'text' },
            { label: 'Canteen Name', key: 'canteen', type: 'text' },
          ].map(f => (
            <div key={f.key} style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>{f.label}</label>
              <input className="input-field" type={f.type} value={profile[f.key]} onChange={e => up(f.key, e.target.value)} />
            </div>
          ))}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary"
            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
            onClick={saveProfile}
            disabled={saving}
          >
            {saving ? '⏳ Saving...' : <><FiCheck size={14} /> Save Changes</>}
          </motion.button>
        </motion.div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Appearance */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            style={{ padding: 24 }}
          >
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Appearance</h3>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 16, borderBottom: '1px solid var(--border)', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>Dark Mode</div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>Toggle between light and dark themes</div>
              </div>
              <ThemeToggle size="toggle" />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 10 }}>Accent Color</div>
              <div style={{ display: 'flex', gap: 10 }}>
                {ACCENT_COLORS.map(c => (
                  <motion.div
                    key={c}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedAccent(c)}
                    style={{
                      width: 30, height: 30, borderRadius: '50%', background: c,
                      cursor: 'pointer', border: selectedAccent === c ? '3px solid white' : '3px solid transparent',
                      boxSizing: 'border-box', boxShadow: selectedAccent === c ? `0 0 12px ${c}` : 'none',
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Notifications */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            style={{ padding: 24 }}
          >
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Notifications</h3>
            {[
              { key: 'email', label: 'Email Alerts', desc: 'Receive daily prediction summaries' },
              { key: 'push', label: 'Push Notifications', desc: 'Browser alerts for demand spikes' },
              { key: 'weekly', label: 'Weekly Reports', desc: 'Performance and accuracy reports' },
              { key: 'alerts', label: 'Low Stock Alerts', desc: 'Notify when items run low' },
            ].map(n => (
              <div key={n.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{n.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>{n.desc}</div>
                </div>
                <div
                  className={`toggle-track ${notifs[n.key] ? 'on' : ''}`}
                  onClick={() => setNotifs(prev => ({ ...prev, [n.key]: !prev[n.key] }))}
                >
                  <div className={`toggle-thumb ${notifs[n.key] ? 'on' : ''}`} />
                </div>
              </div>
            ))}
          </motion.div>

          {/* System Info */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            style={{ padding: 24 }}
          >
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>System Information</h3>
            {SYS_INFO.map(s => (
              <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid var(--border)', fontSize: 14 }}>
                <span style={{ color: 'var(--muted)' }}>{s.label}</span>
                <span style={{ fontWeight: 600, fontFamily: 'JetBrains Mono, monospace', fontSize: 13 }}>{s.value}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
