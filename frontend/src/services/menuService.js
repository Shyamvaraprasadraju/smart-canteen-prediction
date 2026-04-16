import api from './api'

export const menuService = {
  async getAll() {
    try {
      const res = await api.get('/api/menu')
      return res.data
    } catch {
      return DEMO_MENU
    }
  },

  async create(data) {
    try {
      const res = await api.post('/api/menu', data)
      return res.data
    } catch {
      return { ...data, _id: Date.now().toString(), createdAt: new Date().toISOString() }
    }
  },

  async update(id, data) {
    try {
      const res = await api.put(`/api/menu/${id}`, data)
      return res.data
    } catch {
      return { ...data, _id: id }
    }
  },

  async remove(id) {
    try {
      await api.delete(`/api/menu/${id}`)
      return true
    } catch {
      return true
    }
  }
}

const DEMO_MENU = [
  { _id: '1', name: 'Grilled Chicken Rice', category: 'Lunch',     price: 8.5,  popularity: 92, status: 'available' },
  { _id: '2', name: 'Veggie Pasta',         category: 'Lunch',     price: 6.0,  popularity: 78, status: 'available' },
  { _id: '3', name: 'Pancake Stack',        category: 'Breakfast', price: 5.5,  popularity: 88, status: 'available' },
  { _id: '4', name: 'Beef Stew',            category: 'Dinner',    price: 9.0,  popularity: 82, status: 'available' },
  { _id: '5', name: 'Caesar Salad',         category: 'Lunch',     price: 7.0,  popularity: 70, status: 'low_stock' },
  { _id: '6', name: 'Fish Tacos',           category: 'Dinner',    price: 8.0,  popularity: 85, status: 'available' },
]
