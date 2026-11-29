const express = require('express')
const router = express.Router()
const { create, list } = require('../controllers/monitorController')
const { verifyToken } = require('../middleware/authMiddleware')

router.post('/', verifyToken, create)
router.get('/', verifyToken, list)

module.exports = router