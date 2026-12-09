import { Router } from 'express'
import { verifyToken } from '../middleware/authMiddleware'
import { getDashboardSummaryController, getResponseTimeTrendController, getUptimeTrendController } from '../controllers/dashboardController'

const router = Router()

router.get('/summary', verifyToken, getDashboardSummaryController)
router.get('/uptime', verifyToken, getUptimeTrendController)
router.get('/responsetime', verifyToken, getResponseTimeTrendController)

export = router