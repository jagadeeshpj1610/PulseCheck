const express = require('express')
const router = express.Router()
const { create, list, getOneMonitor, updateTheMonitor } = require('../controllers/monitorController')
const { verifyToken } = require('../middleware/authMiddleware')

router.post('/', verifyToken, create)
router.get('/', verifyToken, list)
router.get('/:id', verifyToken, getOneMonitor)
router.put('/:id', verifyToken, updateTheMonitor)

module.exports = router