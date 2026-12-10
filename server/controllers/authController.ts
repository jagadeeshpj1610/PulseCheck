import { Request, Response } from 'express'
import jwt, { SignOptions } from 'jsonwebtoken'
import config from '../config'
import { getUserById, loginUser, registerUser } from '../services/authService'

const register = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, email, password } = req.body;
        const normalizedEmail = email.trim().toLowerCase(), normalizedName = name.trim()
        const user = await registerUser(normalizedName, normalizedEmail, password);

        res.status(201).json({
            success: true,
            message: "User registered Sucessfully",
            data: user
        })

    } catch (error) {
        const e = error as Error & { statusCode?: number }
        if (e.statusCode) {
            res.status(e.statusCode).json({
                success: false,
                message: e.message
            })
            return
        }
        console.error('Register failed:', e.message)
        res.status(500).json({
            success: false,
            message: 'Something went wrong'
        })
    }
}

const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;
        const normalizedEmail = email.trim().toLowerCase()
        const user = await loginUser(normalizedEmail, password)

        const token = jwt.sign(
            { id: user.id },
            config.JWT_SECRET as string,
            { expiresIn: config.JWT_EXPIRES_IN as SignOptions['expiresIn'] }
        )

        res.status(200).json({ success: true, message: "User logged in successfully", token: token, data: user })
    } catch (error) {
        const e = error as Error & { statusCode?: number }
        if (e.statusCode) {
            res.status(e.statusCode).json({ success: false, message: e.message })
            return
        }
        console.error('Login failed:', e.message)
        res.status(500).json({ success: false, message: 'Something went wrong' })
    }
}

const getCurrentUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const user = await getUserById(req.user!.id)
        res.status(200).json({
            success: true,
            message: "Authenticated user",
            user
        });
    } catch (error) {
        const e = error as Error & { statusCode?: number }
        if (e.statusCode) {
            res.status(e.statusCode).json({ success: false, message: e.message })
            return
        }
        console.error('Get Current User Failed:', e.message)
        res.status(500).json({ success: false, message: 'Something went wrong' })
    }
};



export { register, login, getCurrentUser }