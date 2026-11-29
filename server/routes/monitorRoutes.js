const express = require('express')
const router = express.Router()
const { create, list, getOneMonitor } = require('../controllers/monitorController')
const { verifyToken } = require('../middleware/authMiddleware')

router.post('/', verifyToken, create)
router.get('/', verifyToken, list)
router.get('/:id', verifyToken, getOneMonitor)

module.exports = router