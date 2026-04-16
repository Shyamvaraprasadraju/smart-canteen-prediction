import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlus, FiEdit2, FiTrash2, FiX, FiCheck, FiSearch } from 'react-icons/fi'
import { menuService } from '../services/menuService'
import { useCanteenStore } from '../hooks/useStore'
import { categoryBadge, statusConfig, formatCurrency } from '../utils/helpers'
import { Loader } from '../components/Loader'
import toast from 'react-hot-toast'

const EMPTY_FORM = { name: '', category: 'Lunch', price: '', popularity: 75, status: 'available' }

export default function MenuManager() {
  const { menuItems, setMenuItems, addMenuItem, updateMenuItem, removeMenuItem } = useCanteenStore()
  const [showModal, setShowModal] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    menuService.getAll().then(setMenuItems)
  }, [])

  const filtered = menuItems.filter(i =>
    (filter === 'All' || i.category === filter) &&
    i.name.toLowerCase().includes(search.toLowerCase())
  )

  const openAdd = () => { setEditItem(null); setForm(EMPTY_FORM); setShowModal(true) }
  const openEdit = (item) => {
    setEditItem(item)
    setForm({ name: item.name, category: item.category, price: item.price, popularity: item.popularity, status: item.status })
    setShowModal(true)
  }

  const save = async () => {
    if (!form.name.trim() || !form.price) { toast.error('Fill in all required fields'); return }
    setSaving(true)
    const data = { ...form, price: parseFloat(form.price), popularity: parseInt(form.popularity) }
    if (editItem) {
      const updated = await menuService.update(editItem._id, data)
      updateMenuItem(editItem._id, updated)
      toast.success('Item updated!')
    } else {
      const created = await menuService.create(data)
      addMenuItem(created)
      toast.success('Item added!')
    }
    setSaving(false)
    setShowModal(false)
  }

  const del = async (id, name) => {
    await menuService.remove(id)
    removeMenuItem(id)
    toast.success(`"${name}" removed`)
  }

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div style={{ padding: '28px 28px 40px' }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}
      >
        <div>
          <h3 style={{ fontSize: 18, fontWeight: 700 }}>Menu Management</h3>
          <p style={{ fontSize: 13, color: 'var(--muted)' }}>{menuItems.length} items in the database</p>
        </div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 8 }} onClick={openAdd}>
          <FiPlus size={16} /> Add Item
        </motion.button>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}
      >
        <div style={{ position: 'relative', width: 240 }}>
          <FiSearch size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
          <input className="input-field" style={{ paddingLeft: 34 }}
            placeholder="Search menu items..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['All', 'Breakfast', 'Lunch', 'Dinner'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{
                padding: '8px 16px', borderRadius: 8, border: '1px solid var(--border)',
                cursor: 'pointer', fontFamily: 'Sora, sans-serif', fontSize: 13,
                transition: 'all 0.2s',
                background: filter === f ? 'rgba(0,229,160,0.15)' : 'var(--surface)',
                color: filter === f ? 'var(--accent)' : 'var(--muted)',
                borderColor: filter === f ? 'rgba(0,229,160,0.4)' : 'var(--border)',
              }}>
              {f}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, backdropFilter: 'blur(6px)' }}
            onClick={e => e.target === e.currentTarget && setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="glass-card"
              style={{ width: 480, padding: 32 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>{editItem ? 'Edit Item' : 'Add Menu Item'}</h3>
                <button onClick={() => setShowModal(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', display: 'flex' }}>
                  <FiX size={18} />
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 20 }}>
                <div style={{ gridColumn: 'span 2' }}>
                  <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Item Name *</label>
                  <input className="input-field" placeholder="e.g. Grilled Salmon" value={form.name} onChange={e => update('name', e.target.value)} />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Category</label>
                  <select className="select-field" value={form.category} onChange={e => update('category', e.target.value)}>
                    {['Breakfast', 'Lunch', 'Dinner'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Price ($) *</label>
                  <input className="input-field" type="number" step="0.01" placeholder="0.00" value={form.price} onChange={e => update('price', e.target.value)} />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Popularity (0–100)</label>
                  <input className="input-field" type="number" min="0" max="100" value={form.popularity} onChange={e => update('popularity', e.target.value)} />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 6 }}>Status</label>
                  <select className="select-field" value={form.status} onChange={e => update('status', e.target.value)}>
                    <option value="available">Available</option>
                    <option value="low_stock">Low Stock</option>
                    <option value="unavailable">Unavailable</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <button className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                  onClick={save} disabled={saving}>
                  {saving ? <Loader size={14} /> : <FiCheck size={14} />}
                  {editItem ? 'Update' : 'Add Item'}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Table */}
      <motion.div
        className="glass-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{ overflow: 'hidden' }}
      >
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
                {['Item', 'Category', 'Price', 'Popularity', 'Status', 'Actions'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '14px 18px', fontSize: 12, color: 'var(--muted)', fontWeight: 600, whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filtered.map((item, i) => {
                  const sc = statusConfig[item.status] || statusConfig.available
                  return (
                    <motion.tr
                      key={item._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ delay: i * 0.04 }}
                      className="table-row"
                      style={{ borderBottom: '1px solid var(--border)' }}
                    >
                      <td style={{ padding: '14px 18px' }}>
                        <div style={{ fontWeight: 600, fontSize: 14 }}>{item.name}</div>
                      </td>
                      <td style={{ padding: '14px 18px' }}>
                        <span className={`badge ${categoryBadge(item.category)}`}>{item.category}</span>
                      </td>
                      <td style={{ padding: '14px 18px', fontSize: 14, fontWeight: 600 }}>
                        {formatCurrency(item.price)}
                      </td>
                      <td style={{ padding: '14px 18px', width: 150 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div className="progress-bar" style={{ flex: 1 }}>
                            <motion.div
                              className="progress-fill"
                              initial={{ width: 0 }}
                              animate={{ width: `${item.popularity}%` }}
                              transition={{ duration: 0.8 }}
                              style={{
                                background: item.popularity > 80 ? 'var(--accent)' : item.popularity > 60 ? '#f59e0b' : '#ef4444'
                              }}
                            />
                          </div>
                          <span style={{ fontSize: 12, color: 'var(--muted)', width: 30, textAlign: 'right' }}>
                            {item.popularity}%
                          </span>
                        </div>
                      </td>
                      <td style={{ padding: '14px 18px' }}>
                        <span style={{
                          fontSize: 12, padding: '4px 10px', borderRadius: 20,
                          background: `${sc.color}18`, color: sc.color, fontWeight: 600,
                        }}>
                          {sc.label}
                        </span>
                      </td>
                      <td style={{ padding: '14px 18px' }}>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                            onClick={() => openEdit(item)}
                            style={{
                              background: 'rgba(59,130,246,0.1)', color: 'var(--accent2)',
                              border: '1px solid rgba(59,130,246,0.2)', borderRadius: 7,
                              padding: '6px 10px', cursor: 'pointer', display: 'flex',
                              gap: 4, alignItems: 'center', fontFamily: 'Sora, sans-serif', fontSize: 12,
                            }}>
                            <FiEdit2 size={12} /> Edit
                          </motion.button>
                          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                            className="btn-danger" onClick={() => del(item._id, item.name)}>
                            <FiTrash2 size={12} />
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  )
                })}
              </AnimatePresence>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '48px', color: 'var(--muted)', fontSize: 14 }}>
                    <div style={{ fontSize: 36, marginBottom: 10 }}>🔍</div>
                    No items found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
