import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import Sidebar from './components/Sidebar'
import Navbar  from './components/Navbar'
import Login   from './pages/Login'
import Dashboard    from './pages/Dashboard'
import PredictDemand from './pages/PredictDemand'
import Analytics    from './pages/Analytics'
import MenuManager  from './pages/MenuManager'
import Settings     from './pages/Settings'
import { useCanteenStore } from './hooks/useStore'

const PAGE_COMPONENTS = {
  dashboard: Dashboard,
  predict:   PredictDemand,
  analytics: Analytics,
  menu:      MenuManager,
  settings:  Settings,
}

function AppInner() {
  const { user } = useAuth()
  const [page, setPage] = useState('dashboard')
  const { sidebarCollapsed } = useCanteenStore()

  if (!user) return <Login />

  const PageComponent = PAGE_COMPONENTS[page] || Dashboard
  const sidebarW = sidebarCollapsed ? 68 : 240

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <div className="mesh-bg" />

      {/* Sidebar */}
      <Sidebar page={page} setPage={setPage} />

      {/* Main content */}
      <motion.div
        animate={{ marginLeft: sidebarW }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        style={{ flex: 1, minHeight: '100vh', position: 'relative', zIndex: 1, minWidth: 0 }}
      >
        <Navbar page={page} />

        <AnimatePresence mode="wait">
          <motion.main
            key={page}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <PageComponent />
          </motion.main>
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppInner />
      </AuthProvider>
    </ThemeProvider>
  )
}
