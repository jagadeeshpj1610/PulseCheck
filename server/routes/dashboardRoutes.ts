import { Router } from 'express'
import { verifyToken } from '../middleware/authMiddleware'
import { getDashboardSummaryController, getUptimeTrendController } from '../controllers/dashboardController'

const router = Router()

router.get('/summary', verifyToken, getDashboardSummaryController)
router.get('/uptime', verifyToken, getUptimeTrendController)

export = router