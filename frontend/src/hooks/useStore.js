import { create } from 'zustand'

export const useCanteenStore = create((set, get) => ({
  // Predictions
  predictions: [],
  latestPrediction: null,
  predicting: false,

  setPredicting: (v) => set({ predicting: v }),
  addPrediction: (p) => set(state => ({
    predictions: [p, ...state.predictions.slice(0, 49)],
    latestPrediction: p
  })),

  // Menu
  menuItems: [],
  menuLoading: false,
  setMenuItems: (items) => set({ menuItems: items }),
  addMenuItem: (item) => set(state => ({ menuItems: [...state.menuItems, item] })),
  updateMenuItem: (id, data) => set(state => ({
    menuItems: state.menuItems.map(m => m._id === id ? { ...m, ...data } : m)
  })),
  removeMenuItem: (id) => set(state => ({
    menuItems: state.menuItems.filter(m => m._id !== id)
  })),

  // Analytics
  analyticsData: null,
  analyticsLoading: false,
  setAnalyticsData: (data) => set({ analyticsData: data }),
  setAnalyticsLoading: (v) => set({ analyticsLoading: v }),

  // UI
  sidebarCollapsed: false,
  toggleSidebar: () => set(state => ({ sidebarCollapsed: !state.sidebarCollapsed })),
}))
