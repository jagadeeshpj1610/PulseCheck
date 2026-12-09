import express, { Request, Response, NextFunction } from 'express'
import cors from 'cors'
import config from './config'
import { testConnection } from './config/dbConnection'
import authRoutes from './routes/authRoutes'
import monitorRoutes from './routes/monitorRoutes'
import incidentRoutes from "./routes/incidentRoutes";
import dashboardRoutes from "./routes/dashboardRoutes"
import { startScheduler, stopScheduler } from './services/schedulerService'
import type { Server } from 'node:http'
import { pool } from './config/dbConnection'


const app = express()
let server: Server | null = null
let isShuttingDown = false

app.use(cors())
app.use(express.json())

const start = async (): Promise<void> => {
    try {
        await testConnection()

        if (isShuttingDown) return

        console.log('Database connection successful')

        server = app.listen(Number(config.PORT))

        server.once('listening', () => {
            if (isShuttingDown) return

            console.log(`Server is running on port ${config.PORT}`)

            if (process.env.SCHEDULER_ENABLED === 'true') {
                startScheduler()
            } else {
                console.log('Monitoring scheduler disabled')
            }
        })

        server.on('error', (error: NodeJS.ErrnoException) => {
            console.error('HTTP server error:', error.code || error.message)

            process.exitCode = 1

            void shutdown('SERVER_ERROR')
        })

    } catch (error) {
        const e = error as Error & { code?: string }

        console.error('Server startup failed:', e.code || e.message || e)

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
app.use("/incidents", incidentRoutes);
app.use("/dashboard", dashboardRoutes)

app.use((req: Request, res: Response) => {
    res.status(404).json({ success: false, message: 'Route not found' })
})

app.use((err: Error & { type?: string }, req: Request, res: Response, next: NextFunction) => {
    if (err.type === 'entity.parse.failed') {
        res.status(400).json({
            success: false,
            message: 'Invalid JSON body'
        })
        return
    }

    console.error('Unhandled error:', err.message)

    res.status(500).json({
        success: false,
        message: 'Something went wrong'
    })
})

const closeServer = async (): Promise<void> => {
    if (!server || !server.listening) return

    const httpServer = server

    return new Promise<void>((resolve, reject) => {

        const timer = setTimeout(() => {
            console.warn(
                'HTTP shutdown timeout. Closing remaining connections...'
            )

            httpServer.closeAllConnections()
        }, 10000)

        httpServer.close((error) => {
            clearTimeout(timer)

            if (error) {
                reject(error)
                return
            }

            console.log('HTTP server closed')
            resolve()
        })
    })
}

const shutdown = async (signal: string): Promise<void> => {
    if (isShuttingDown) return

    isShuttingDown = true

    console.log(`\nReceived ${signal}. Shutting down...`)

    try {
        await Promise.all([
            closeServer(),
            stopScheduler()
        ])

        await pool.end()

        console.log('Database connections closed')
        console.log('Graceful shutdown completed')

    } catch (error) {
        console.error('Shutdown failed:', error)
        process.exitCode = 1
    }
}

process.on('SIGINT', () => {
    void shutdown('SIGINT')
})

process.on('SIGTERM', () => {
    void shutdown('SIGTERM')
})

start()
