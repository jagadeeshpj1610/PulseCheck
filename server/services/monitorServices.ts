// const { pool } = require('../config/dbConnection')

// const createMonitor = async (userId, data) => {
//     const { name, url, method, interval_seconds, timeout_seconds, expected_status_code } = data

//     const result = await pool.query(
//         `INSERT INTO monitors (user_id, name, url, method, interval_seconds, timeout_seconds, expected_status_code)
//          VALUES ($1, $2, $3, COALESCE($4, 'GET'), COALESCE($5, 300), COALESCE($6, 10), COALESCE($7, 200))
//          RETURNING *`,
//         [userId, name, url, method, interval_seconds, timeout_seconds, expected_status_code]
//     )

//     return result.rows[0]
// }

// const listMonitors = async (userId) => {
//     const result = await pool.query(
//         `SELECT * FROM monitors WHERE user_id = $1 ORDER BY created_at DESC`, [userId]
//     )
//     return result.rows
// }

// const getMonitorById = async (monitorId, userId) => {
//     const result = await pool.query(
//         `SELECT * FROM monitors WHERE id = $1 AND user_id = $2`, [monitorId, userId]
//     )
//     return result.rows[0]
// }

// const updateMonitor = async (userId, monitorId, data) => {
//     const { name, url, method, interval_seconds, timeout_seconds, expected_status_code } = data;
//     const result = await pool.query(
//         `UPDATE monitors
//      SET name = COALESCE($3, name),
//          url = COALESCE($4, url),
//          method = COALESCE($5, method),
//          interval_seconds = COALESCE($6, interval_seconds),
//          timeout_seconds = COALESCE($7, timeout_seconds),
//          expected_status_code = COALESCE($8, expected_status_code),
//          updated_at = now()
//      WHERE id = $1 AND user_id = $2
//      RETURNING *`,
//         [monitorId, userId, name, url, method, interval_seconds, timeout_seconds, expected_status_code]
//     )
//     return result.rows[0]
// }

// const deleteMonitor = async(userId, monitorId) => {
//     const result = await pool.query(`DELETE FROM monitors WHERE id = $1 AND user_id = $2 RETURNING id`, [monitorId, userId])
//     return result.rows[0]
// }


// module.exports = { createMonitor, listMonitors, getMonitorById, updateMonitor , deleteMonitor}

import { pool } from "../config/dbConnection";
import { Monitor, CreateMonitorInput, UpdateMonitorInput } from "../types/models";

const createMonitor = async (userId: string, data: CreateMonitorInput): Promise<Monitor> => {
    const { name, url, method, interval_seconds, timeout_seconds, expected_status_code, is_active } = data
    const result = await pool.query<Monitor>(
        `INSERT INTO monitors (user_id, name, url, method, interval_seconds, timeout_seconds, expected_status_code, is_active)
            VALUES ($1, $2, $3, COALESCE($4, 'GET'), COALESCE($5, 300), COALESCE($6, 10), COALESCE($7, 200), COALESCE($8, true))
            RETURNING *`,
        [userId, name, url, method, interval_seconds, timeout_seconds, expected_status_code, is_active]
    )
    return result.rows[0]
}

const listMonitors = async (userId: string): Promise<Monitor[]> => {
    const result = await pool.query<Monitor>(
        `SELECT * FROM monitors WHERE user_id = $1 ORDER BY created_at DESC`, [userId]
    )
    return result.rows
}

const getMonitorById = async (monitorId: string, userId: string): Promise<Monitor | null> => {
    const result = await pool.query<Monitor>(
        `SELECT * FROM monitors WHERE id = $1 AND user_id = $2`, [monitorId, userId]
    )
    return result.rows[0] ?? null
}

const updateMonitor = async (userId: string, monitorId: string, data: UpdateMonitorInput): Promise<Monitor | null> => {
    const { name, url, method, interval_seconds, timeout_seconds, expected_status_code } = data;
    const result = await pool.query<Monitor>(
        `UPDATE monitors
         SET name = COALESCE($3, name),
             url = COALESCE($4, url),
                method = COALESCE($5, method),
                interval_seconds = COALESCE($6, interval_seconds),
                timeout_seconds = COALESCE($7, timeout_seconds),
                expected_status_code = COALESCE($8, expected_status_code),
                updated_at = now()
            WHERE id = $1 AND user_id = $2
            RETURNING *`,
        [monitorId, userId, name, url, method, interval_seconds, timeout_seconds, expected_status_code]

    )
    return result.rows[0] ?? null
}

const deleteMonitor = async (userId: string, monitorId: string): Promise<Pick<Monitor, "id"> | null> => {
    const result = await pool.query<Pick<Monitor, "id">>(`DELETE FROM monitors WHERE id = $1 AND user_id = $2 RETURNING id`, [monitorId, userId])
    return result.rows[0] ?? null
}

const setMonitorStatus = async (monitorId: string, userId: string, isActive: boolean): Promise<Monitor | undefined> => {
    const result = await pool.query<Monitor>(
        `UPDATE monitors
        SET is_active = $3, updated_at = now()
        WHERE id = $1 AND user_id = $2
        RETURNING *`, [monitorId, userId, isActive]
    )
    return result.rows[0];
}

const getDueMonitors = async (limit : number): Promise<Monitor[]> => {
    const result = await pool.query<Monitor>(
        `SELECT * FROM monitors
        WHERE is_active = true AND (last_checked_at IS NULL OR last_checked_at + 
                interval_seconds * INTERVAL '1 second' <= NOW()) ORDER BY last_checked_at ASC NULLS FIRST LIMIT $1`,
        [limit] 
    )
    return result.rows
}


export { createMonitor, listMonitors, getMonitorById, updateMonitor, deleteMonitor, setMonitorStatus, getDueMonitors }