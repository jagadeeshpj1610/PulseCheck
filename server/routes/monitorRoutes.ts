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
import { create, list, getOneMonitor, updateTheMonitor, deleteTheMonitor  } from '../controllers/monitorController'
import { verifyToken } from '../middleware/authMiddleware'

router.post('/', verifyToken, create)
router.get('/', verifyToken, list)
router.get('/:id', verifyToken, getOneMonitor)
router.put('/:id', verifyToken, updateTheMonitor)
router.delete('/:id', verifyToken, deleteTheMonitor)

export = router