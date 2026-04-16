/**
 * Smart Canteen — MongoDB Seed Data
 * Run: node database/seed.js
 * (Requires the backend to be set up with .env configured)
 */

import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import dotenv from 'dotenv'

dotenv.config({ path: '../backend/.env' })

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/smart-canteen'

// ── Schemas ──────────────────────────────────────────────────────
const userSchema = new mongoose.Schema({ name: String, email: String, password: String, role: String }, { timestamps: true })
const menuSchema = new mongoose.Schema({ name: String, category: String, price: Number, popularity: Number, status: String }, { timestamps: true })

const User     = mongoose.model('User',     userSchema)
const MenuItem = mongoose.model('MenuItem', menuSchema)

const MENU_ITEMS = [
  { name: 'Grilled Chicken Rice', category: 'Lunch',     price: 8.5,  popularity: 92, status: 'available'  },
  { name: 'Veggie Pasta',         category: 'Lunch',     price: 6.0,  popularity: 78, status: 'available'  },
  { name: 'Pancake Stack',        category: 'Breakfast', price: 5.5,  popularity: 88, status: 'available'  },
  { name: 'Egg Benedict',         category: 'Breakfast', price: 7.0,  popularity: 80, status: 'available'  },
  { name: 'Beef Stew',            category: 'Dinner',    price: 9.0,  popularity: 82, status: 'available'  },
  { name: 'Caesar Salad',         category: 'Lunch',     price: 7.0,  popularity: 70, status: 'low_stock'  },
  { name: 'Fish Tacos',           category: 'Dinner',    price: 8.0,  popularity: 85, status: 'available'  },
  { name: 'Lentil Soup',          category: 'Lunch',     price: 4.5,  popularity: 65, status: 'available'  },
  { name: 'Grilled Salmon',       category: 'Dinner',    price: 12.0, popularity: 90, status: 'available'  },
  { name: 'Oatmeal Bowl',         category: 'Breakfast', price: 4.0,  popularity: 72, status: 'available'  },
]

async function seed() {
  await mongoose.connect(MONGO_URI)
  console.log('✅ Connected to MongoDB')

  // Clear existing
  await User.deleteMany({})
  await MenuItem.deleteMany({})

  // Create admin user
  const hash = await bcrypt.hash('admin123', 12)
  const admin = await User.create({ name: 'Canteen Admin', email: 'admin@canteen.com', password: hash, role: 'admin' })
  console.log(`✅ Admin created: admin@canteen.com / admin123`)

  // Seed menu
  await MenuItem.insertMany(MENU_ITEMS)
  console.log(`✅ Seeded ${MENU_ITEMS.length} menu items`)

  console.log('\n🎉 Database seeded successfully!')
  console.log('   Login: admin@canteen.com | admin123')
  await mongoose.disconnect()
}

seed().catch(console.error)
