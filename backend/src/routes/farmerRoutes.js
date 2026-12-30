import { Router } from 'express'
import { getFarmerDashboard, getFarmerMe, updateFarmerMe } from '../controllers/farmerController.js'
import { authenticate, authorize } from '../middleware/authMiddleware.js'

const router = Router()

router.use(authenticate, authorize('farmer'))
router.get('/me', getFarmerMe)
router.patch('/me', updateFarmerMe)
router.get('/dashboard', getFarmerDashboard)

export default router
