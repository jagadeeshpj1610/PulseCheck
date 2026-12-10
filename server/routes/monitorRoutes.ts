
import express from 'express'
const router = express.Router()
import { create, list, getOneMonitor, updateTheMonitor, deleteTheMonitor, updateMonitorStatus, getCheckedHistory, getMonitorStatsController } from '../controllers/monitorController'
import { verifyToken } from '../middleware/authMiddleware'
import { validateMonitorId, validateCreateMonitor, validateUpdateMonitor, validateCheckHistoryQuery } from '../validators/monitorValidators'
import { validateIncidentQuery } from '../validators/incidentValidator'
import { getMonitorIncidentsController } from '../controllers/incidentController'
import { route } from './authRoutes'


router.post('/', verifyToken, validateCreateMonitor, create)
router.get('/', verifyToken, list)
router.get('/:id', verifyToken, validateMonitorId, getOneMonitor)
router.put('/:id', verifyToken, validateMonitorId, validateUpdateMonitor, updateTheMonitor)
router.delete('/:id', verifyToken, validateMonitorId, deleteTheMonitor)
router.patch('/:id/status', verifyToken, validateMonitorId, updateMonitorStatus)
router.get('/:id/checks', verifyToken, validateMonitorId, validateCheckHistoryQuery, getCheckedHistory)
router.get("/:id/incidents", verifyToken, validateIncidentQuery, getMonitorIncidentsController)
router.get("/:id/stats",verifyToken, validateMonitorId, getMonitorStatsController)

export = router