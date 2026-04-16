import express from 'express'
import { getAll, create, update, remove } from '../controllers/menuController.js'
import { protect } from '../middlewares/authMiddleware.js'

const router = express.Router()
router.get('/',        getAll)
router.post('/',       protect, create)
router.put('/:id',     protect, update)
router.delete('/:id',  protect, remove)
export default router
