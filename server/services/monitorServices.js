const { use } = require('react')
const { pool } = require('../config/dbConnection')

const createMonitor = async (userId, data) => {
    const { name, url, method, interval_seconds, timeout_seconds, expected_status_code } = data

    const result = await pool.query(
        `INSERT INTO monitors (user_id, name, url, method, interval_seconds, timeout_seconds, expected_status_code)
         VALUES ($1, $2, $3, COALESCE($4, 'GET'), COALESCE($5, 300), COALESCE($6, 10), COALESCE($7, 200))
         RETURNING *`,
        [userId, name, url, method, interval_seconds, timeout_seconds, expected_status_code]
    )

    return result.rows[0]
}

const listMonitors = async (userId) => {
    const result = await pool.query(
        `SELECT * FROM WHERE user_id = $1 ORDER BY created_at DESC`, [userId]
    )
    return result.rows
}

module.exports = { createMonitor, listMonitors }