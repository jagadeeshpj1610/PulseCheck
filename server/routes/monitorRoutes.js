const express = require('express')
const router = express.Router()
const { create } = require('../controllers/monitorController')
const { verifyToken } = require('../middleware/authMiddleware')

router.post('/', verifyToken, create)

module.exports = router