import mongoose from 'mongoose'

const menuItemSchema = new mongoose.Schema({
  name:       { type: String, required: true, trim: true },
  category:   { type: String, enum: ['Breakfast', 'Lunch', 'Dinner'], required: true },
  price:      { type: Number, required: true, min: 0 },
  popularity: { type: Number, default: 70, min: 0, max: 100 },
  status:     { type: String, enum: ['available', 'low_stock', 'unavailable'], default: 'available' },
  createdBy:  { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true })

export default mongoose.model('MenuItem', menuItemSchema)
