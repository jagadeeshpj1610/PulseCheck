import { pool } from "../config/dbConnection";
import { Monitor, CreateMonitorInput, UpdateMonitorInput, MonitorPerformanceStats } from "../types/models";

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

const listMonitors = async (userId: string, limit: number, offset: number): Promise<Monitor[]> => {
    const result = await pool.query<Monitor>(
        `SELECT * FROM monitors WHERE user_id = $1 ORDER BY created_at DESC id DESC LIMIT $2 OFFSET $S3`, [userId, limit ?? null, offset]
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

const getDueMonitors = async (limit: number): Promise<Monitor[]> => {
    const result = await pool.query<Monitor>(
        `SELECT * FROM monitors
        WHERE is_active = true AND (last_checked_at IS NULL OR last_checked_at + 
                interval_seconds * INTERVAL '1 second' <= NOW()) ORDER BY last_checked_at ASC NULLS FIRST LIMIT $1`,
        [limit]
    )
    return result.rows
}

export const getMonitorStats = async (
    monitorId: string,
    userId: string
): Promise<MonitorPerformanceStats> => {

    const result = await pool.query<
        Omit<MonitorPerformanceStats, "period">
    >(
        `
        SELECT
            ROUND(
                100.0 * COUNT(*) FILTER (WHERE cr.is_up = true)
                / NULLIF(COUNT(*), 0),
                2
            )::float8 AS uptime_percentage,

            ROUND(AVG(cr.response_time))::float8 AS avg_response_time,

            COUNT(*)::int AS total_checks,

            COUNT(*) FILTER (
                WHERE cr.is_up = true
            )::int AS successful_checks,

            COUNT(*) FILTER (
                WHERE cr.is_up = false
            )::int AS failed_checks

        FROM check_results cr
        INNER JOIN monitors m ON cr.monitor_id = m.id

        WHERE m.id = $1
          AND m.user_id = $2
          AND cr.checked_at >= NOW() - INTERVAL '24 hours'
          AND cr.checked_at <= NOW()
        `,
        [monitorId, userId]
    );

    return {
        ...result.rows[0]!,
        period: "24h"
    };
};


export { createMonitor, listMonitors, getMonitorById, updateMonitor, deleteMonitor, setMonitorStatus, getDueMonitors }