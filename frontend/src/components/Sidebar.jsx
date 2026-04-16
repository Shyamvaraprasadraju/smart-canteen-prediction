import { motion, AnimatePresence } from 'framer-motion'
import {
  FiGrid, FiCpu, FiBarChart2, FiList,
  FiSettings, FiLogOut, FiChevronLeft, FiChevronRight
} from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { useCanteenStore } from '../hooks/useStore'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: FiGrid, badge: null },
  { id: 'predict', label: 'AI Predict', icon: FiCpu, badge: 'AI' },
  { id: 'analytics', label: 'Analytics', icon: FiBarChart2, badge: null },
  { id: 'menu', label: 'Menu Manager', icon: FiList, badge: null },
  { id: 'settings', label: 'Settings', icon: FiSettings, badge: null },
]

export default function Sidebar({ page, setPage }) {
  const { user, logout } = useAuth()
  const { sidebarCollapsed, toggleSidebar } = useCanteenStore()
  const w = sidebarCollapsed ? 68 : 240

  return (
    <motion.div
      animate={{ width: w }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      style={{
        width: w, height: '100vh',
        background: 'var(--surface)', borderRight: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column',
        position: 'fixed', left: 0, top: 0, zIndex: 100,
        overflow: 'hidden',
      }}
    >
      {/* Logo */}
      <div style={{
        padding: '18px 14px', borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: 12, minHeight: 70,
      }}>
        <motion.div
          whileHover={{ scale: 1.05 }}
          onClick={toggleSidebar}
          style={{
            width: 38, height: 38, borderRadius: 11,
            background: 'linear-gradient(135deg, var(--accent), #3b82f6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, flexShrink: 0, cursor: 'pointer',
          }}
        >
          🍽
        </motion.div>
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              style={{ flex: 1, overflow: 'hidden' }}
            >
              <div style={{ fontWeight: 800, fontSize: 14, whiteSpace: 'nowrap' }}>Smart Canteen</div>
              <div style={{ fontSize: 11, color: 'var(--accent)', fontWeight: 500 }}>AI Predictor</div>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleSidebar}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'var(--muted)', display: 'flex', padding: 4,
                borderRadius: 6, flexShrink: 0,
              }}
            >
              <FiChevronLeft size={16} />
            </motion.button>
          )}
        </AnimatePresence>
        {sidebarCollapsed && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={toggleSidebar}
            style={{
              position: 'absolute', right: -12, top: '50%',
              transform: 'translateY(-50%)',
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: '50%', width: 24, height: 24, cursor: 'pointer',
              color: 'var(--muted)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              zIndex: 10,
            }}
          >
            <FiChevronRight size={12} />
          </motion.button>
        )}
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: '12px 8px', overflowY: 'auto' }}>
        {NAV_ITEMS.map(item => {
          const Icon = item.icon
          const active = page === item.id
          return (
            <motion.div
              key={item.id}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
              className={`nav-item ${active ? 'active' : ''}`}
              onClick={() => setPage(item.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '11px 12px', marginBottom: 4, cursor: 'pointer',
                color: active ? 'var(--accent)' : 'var(--muted)',
                whiteSpace: 'nowrap', overflow: 'hidden',
              }}
            >
              <span style={{ flexShrink: 0 }}><Icon size={18} /></span>
              <AnimatePresence>
                {!sidebarCollapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ fontSize: 14, fontWeight: 500, flex: 1 }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {!sidebarCollapsed && item.badge && (
                <span className="badge badge-green" style={{ fontSize: 9, marginLeft: 'auto' }}>{item.badge}</span>
              )}
            </motion.div>
          )
        })}
      </nav>

      {/* User */}
      <div style={{ padding: '12px 8px', borderTop: '1px solid var(--border)' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '10px 12px', borderRadius: 10,
          background: 'var(--glass)', border: '1px solid var(--border)',
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--accent), #3b82f6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, fontWeight: 700, flexShrink: 0,
          }}>
            {user?.name?.[0]?.toUpperCase() || 'A'}
          </div>
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ flex: 1, minWidth: 0 }}
              >
                <div style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {user?.name || 'Admin'}
                </div>
                <div style={{ fontSize: 11, color: 'var(--muted)' }}>Manager</div>
              </motion.div>
            )}
          </AnimatePresence>
          {!sidebarCollapsed && (
            <motion.button
              whileHover={{ color: 'var(--danger)' }}
              onClick={logout}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', padding: 4, display: 'flex', borderRadius: 6 }}
              title="Logout"
            >
              <FiLogOut size={16} />
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  )
}
