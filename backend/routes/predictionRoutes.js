import express from 'express'
import { predict, getHistory } from '../controllers/predictionController.js'
import { protect } from '../middlewares/authMiddleware.js'

const router = express.Router()
router.post('/',        predict)        // Public (demo-friendly)
router.get('/history', protect, getHistory)
export default router
