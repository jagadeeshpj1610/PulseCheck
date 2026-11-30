const express = require('express')
const router = express.Router()
const { create, list, getOneMonitor, updateTheMonitor, deleteTheMonitor } = require('../controllers/monitorController')
const { verifyToken } = require('../middleware/authMiddleware')
console.log({ create: typeof create, list: typeof list, getOne: typeof getOne, updateTheMonitor: typeof updateTheMonitor, deleteTheMonitor: typeof deleteTheMonitor, verifyToken: typeof verifyToken })

router.post('/', verifyToken, create)
router.get('/', verifyToken, list)
router.get('/:id', verifyToken, getOneMonitor)
router.put('/:id', verifyToken, updateTheMonitor)
router.delete('/:id', verifyToken, deleteTheMonitor)

module.exports = router