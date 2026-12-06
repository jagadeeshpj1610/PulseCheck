import { pool } from '../config/dbConnection'
import { checkResult, CheckOutcome } from '../types/models'

const saveCheckResult = async (monitorId: string, outcome: CheckOutcome): Promise<checkResult> => {
    const client = await pool.connect()
    try {
        await client.query('BEGIN')
        const result = await client.query<checkResult>(
            `INSERT INTO check_results (monitor_id, is_up, status_code, response_time, error_message, checked_at)
             VALUES ($1, $2, $3, $4, $5, NOW())
             RETURNING *`,
            [monitorId, outcome.is_up, outcome.status_code, outcome.response_time, outcome.error_message]
        )
        const savedResult = result.rows[0]

        if (!savedResult) {
            throw new Error('Failed to save check result')
        }

        await client.query(
            `UPDATE monitors
            SET last_checked_at = NOW()
            WHERE id = $1`,
            [monitorId]
        )

        await client.query('COMMIT')

        return savedResult
    } catch (error) {
        await client.query('ROLLBACK')
        throw error
    } finally {
        client.release()
    }
}

export { saveCheckResult }