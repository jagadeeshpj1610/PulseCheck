// const express = require('express')
// const router = express.Router()
// const { create, list, getOneMonitor, updateTheMonitor, deleteTheMonitor } = require('../controllers/monitorController')
// const { verifyToken } = require('../middleware/authMiddleware')

// router.post('/', verifyToken, create)
// router.get('/', verifyToken, list)
// router.get('/:id', verifyToken, getOneMonitor)
// router.put('/:id', verifyToken, updateTheMonitor)
// router.delete('/:id', verifyToken, deleteTheMonitor)

// module.exports = router
import express from 'express'
const router = express.Router()
import { create, list, getOneMonitor, updateTheMonitor, deleteTheMonitor, updateMonitorStatus, getCheckedHistory } from '../controllers/monitorController'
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

export = router