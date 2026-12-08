import type { PoolClient } from "pg";

const FAILURE_THRESHOLD = 3;

const hasContinousFailures = async (client: PoolClient, monitorId: string): Promise<boolean> => {
    const result = await client.query<{ is_up: boolean }>(
        `SELECT is_up FROM check_results WHERE monitor_id = $1 ORDER BY checked_at DESC, id DESC LIMIT $2`, [monitorId, FAILURE_THRESHOLD])
    return (result.rows.length === FAILURE_THRESHOLD && result.rows.every(check => !check.is_up))
}

export {hasContinousFailures}