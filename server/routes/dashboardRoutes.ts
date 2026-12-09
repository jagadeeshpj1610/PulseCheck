import { Router } from 'express'
import { verifyToken } from '../middleware/authMiddleware'
import { getDashboardSummaryController } from '../controllers/dashboardController'

const router = Router()

router.get('/', verifyToken, getDashboardSummaryController)

export = router