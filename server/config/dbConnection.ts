import { Pool } from 'pg'
import config from '../config/index.js'

const pool = new Pool({
    host: config.DB_HOST,
    port: Number(config.DB_PORT),
    user: config.DB_USER,
    password: config.DB_PASSWORD,
    database: config.DB_NAME
})

pool.on('error', (err:Error) => {
    console.error('Unexpected error on idle client', err.message)
})

const testConnection = async () :Promise<void> => {
    await pool.query('SELECT 1')
}


export {pool, testConnection}