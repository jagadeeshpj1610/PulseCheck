import express from 'express'
const router = express.Router();
import { verifyToken } from '../middleware/authMiddleware';

import {register, login, getCurrentUser} from '../controllers/authController'
import { validateUserRegister, validateLoginUser } from '../validators/authValidator';

router.post('/register', validateUserRegister, register)
router.post('/login' , validateLoginUser, login)
router.get('/me',verifyToken, getCurrentUser)

export = router