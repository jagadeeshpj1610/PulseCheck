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
        `SELECT * FROM monitors WHERE user_id = $1 ORDER BY created_at DESC`, [userId]
    )
    return result.rows
}

const getMonitorById = async (monitorId, userId) => {
    const result = await pool.query(
        `SELECT * FROM monitors WHERE id = $1 AND user_id = $2`, [monitorId, userId]
    )
    return result.rows[0]
}

const updateMonitor = async (userId, monitorId, data) => {
    const { name, url, method, interval_seconds, timeout_seconds, expected_status_code } = data;
    const modifiedMonitor = await pool.query(
        `UPDATE monitors
         SET name = COLLESCE($3),
          url = COLLESCSE($4),
          method = COLLESCE($5),
          interval_seconds = COLLESCE($6)
          expected_status_code = COLLESCSE($7),
          updated_at = NOW()
        WHERE id = $1 AND user_id = $2
        RETURNING *
        `, [monitorId, userId, name, url, method, interval_seconds, timeout_seconds, expected_status_code]
    )
    return modifiedMonitor.rows[0];
}


module.exports = { createMonitor, listMonitors, getMonitorById, updateMonitor }