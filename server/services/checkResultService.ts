import { pool } from '../config/dbConnection'
import { checkResult, CheckOutcome } from '../types/models'
import { evaluateIncident } from './incidentService'

const saveCheckResult = async (monitorId: string, outcome: CheckOutcome): Promise<checkResult> => {
    const client = await pool.connect()
    try {
        await client.query('BEGIN')
        const monitorResult = await client.query(
            `SELECT id FROM monitors
            WHERE id = $1
            FOR UPDATE`,
            [monitorId]
        );

        if (monitorResult.rows.length === 0) {
            throw new Error('Monitor not found');
        }
        const result = await client.query<checkResult>(
            `INSERT INTO check_results (monitor_id, is_up, status_code, response_time, error_message, checked_at)
             VALUES ($1, $2, $3, $4, $5, clock_timestamp())
             RETURNING *`,
            [monitorId, outcome.is_up, outcome.status_code, outcome.response_time, outcome.error_message]
        )
        const savedResult = result.rows[0]

        if (!savedResult) {
            throw new Error('Failed to save check result')
        }

        await client.query(
            `UPDATE monitors
            SET last_checked_at = (
            SELECT checked_at FROM check_results WHERE id = $2)
            WHERE id = $1`,
            [monitorId, savedResult.id]
        )

        await evaluateIncident(client, monitorId, outcome.is_up, outcome.error_message);

        await client.query('COMMIT')

        return savedResult
    } catch (error) {
        await client.query('ROLLBACK')
        throw error
    } finally {
        client.release()
    }
}

const getCheckHistory = async (monitorId: string, userId: string, limit: number, offset: number): Promise<checkResult[]> => {
    const result = await pool.query<checkResult>(
        `SELECT cr.*
        FROM check_results cr
        INNER JOIN monitors m ON cr.monitor_id = m.id
        WHERE cr.monitor_id = $1
        AND m.user_id = $2
        ORDER BY cr.checked_at DESC, cr.id DESC
        LIMIT $3 OFFSET $4;`, [monitorId, userId, limit, offset]
    )
    return result.rows
}

export { saveCheckResult, getCheckHistory }