import { Router } from 'express'
import { getBuyerDashboard, getBuyerMe, updateBuyerMe } from '../controllers/buyerController.js'
import { authenticate, authorize } from '../middleware/authMiddleware.js'

const router = Router()

router.use(authenticate, authorize('buyer'))
router.get('/me', getBuyerMe)
router.patch('/me', updateBuyerMe)
router.get('/dashboard', getBuyerDashboard)

export default router
