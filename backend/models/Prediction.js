import mongoose from 'mongoose'

const predictionSchema = new mongoose.Schema({
  day:             { type: String, required: true },
  meal:            { type: String, required: true },
  weather:         { type: String, required: true },
  event:           { type: String, default: 'No' },
  predicted_meals: { type: Number, required: true },
  confidence:      { type: String },
  confidence_pct:  { type: Number },
  insight:         { type: String },
  breakdown: {
    protein: Number,
    veg:     Number,
    dessert: Number,
  },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true })

export default mongoose.model('Prediction', predictionSchema)
