// Format numbers with commas
export const formatNumber = (n) =>
  n?.toLocaleString('en-US') ?? '0'

// Format currency
export const formatCurrency = (n, symbol = '$') =>
  `${symbol}${parseFloat(n).toFixed(2)}`

// Format date/time
export const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

export const formatTime = (d) =>
  new Date(d).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })

export const formatDateTime = (d) => {
  const date = new Date(d)
  const now = new Date()
  const diff = (now - date) / 1000
  if (diff < 60) return 'Just now'
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  return formatDate(d)
}

// Meal emoji
export const mealEmoji = (meal) =>
  ({ Breakfast: '☀️', Lunch: '🍱', Dinner: '🌙' }[meal] ?? '🍽')

// Weather emoji
export const weatherEmoji = (w) =>
  ({ Sunny: '☀️', Rainy: '🌧', Cloudy: '☁️', Windy: '💨' }[w] ?? '🌤')

// Confidence color
export const confidenceColor = (c) =>
  ({ High: 'var(--accent)', Medium: '#f59e0b', Low: '#ef4444' }[c] ?? '#6b7fa3')

// Category badge class
export const categoryBadge = (cat) =>
  ({ Lunch: 'badge-green', Breakfast: 'badge-amber', Dinner: 'badge-blue' }[cat] ?? 'badge-blue')

// Status config
export const statusConfig = {
  available: { color: 'var(--accent)', label: 'Available' },
  low_stock: { color: '#f59e0b', label: 'Low Stock' },
  unavailable: { color: '#ef4444', label: 'Unavailable' },
}

// Clamp
export const clamp = (val, min, max) => Math.min(Math.max(val, min), max)
