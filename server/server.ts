import express, { Request, Response, NextFunction } from 'express'
import cors from 'cors'
import config from './config'
import { testConnection } from './config/dbConnection'
import authRoutes from './routes/authRoutes'
import monitorRoutes from './routes/monitorRoutes'


const app = express()

app.use(cors())
app.use(express.json())

const start = async () => {
    try {
        await testConnection()
        console.log("database connection successful");
        app.listen(Number(config.PORT), () => {
            console.log(`Server is running on port ${config.PORT}`)
        })
    } catch (error) {
        const e = error as Error & { code?: string }
        console.error('Database connection failed:', error.code || error.message || error)
        process.exit(1)
    }
}

app.get('/health', async (req: Request, res: Response): Promise<void> => {
    try {
        await testConnection()
        res.status(200).json({ status: "ok", database: "connected", message: "backend server is running" })
    } catch (error) {
        const e = error as Error
        console.error('Health check failed:', e.message)
        res.status(503).json({ status: "error", database: "not connected", message: "backend server is running but database is not connected" })
    }
})

app.use('/auth', authRoutes)
app.use('/monitors', monitorRoutes)

app.use((req: Request, res: Response) => {
    res.status(404).json({ success: false, message: 'Route not found' })
})

app.use((err: Error & { type?: string }, req: Request, res: Response, next: NextFunction) => {
    if (err.type === 'entity.parse.failed') {
        res.status(400).json({ success: false, message: 'Invalid JSON body' })
    }
    console.error('Unhandled error:', err.message)
    res.status(500).json({ success: false, message: 'Something went wrong' })
})

start()
