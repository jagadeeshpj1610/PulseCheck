import type { PoolClient } from "pg";
import type { Incident, IncidentQueryInput, IncidentWithMonitor } from "../types/models";
import { pool } from "../config/dbConnection";

const FAILURE_THRESHOLD = 3;

const hasContinousFailures = async (client: PoolClient, monitorId: string): Promise<boolean> => {
    const result = await client.query<{ is_up: boolean }>(
        `SELECT is_up FROM check_results WHERE monitor_id = $1 ORDER BY checked_at DESC, id DESC LIMIT $2`, [monitorId, FAILURE_THRESHOLD])
    return (result.rows.length === FAILURE_THRESHOLD && result.rows.every(check => !check.is_up))
}

const createIncident = async (client: PoolClient, monitorId: string, errorMessage: string | null): Promise<Incident | null> => {
    const result = await client.query<Incident>(
        `INSERT INTO incidents (monitor_id, error_message)
         VALUES ($1, $2)
         ON CONFLICT (monitor_id)
         WHERE status = 'OPEN'
         DO NOTHING
         RETURNING *`,
        [monitorId, errorMessage]
    )
    return result.rows[0] ?? null
}

const resolveIncident = async (client: PoolClient, monitorId: string): Promise<Incident | null> => {
    const result = await client.query<Incident>(
        `UPDATE incidents
         SET status = 'RESOLVED',
             resolved_at = clock_timestamp()
         WHERE monitor_id = $1
         AND status = 'OPEN'
         RETURNING *`,
        [monitorId]
    )
    return result.rows[0] ?? null
}

const evaluateIncident = async (client: PoolClient, monitorId: string, isUp: boolean, errorMessage: string | null): Promise<void> => {
    if (isUp) {
        await resolveIncident(client, monitorId);
        return;
    }
    const consecutiveFailures = await hasContinousFailures(client, monitorId);
    if (consecutiveFailures) {
        await createIncident(client, monitorId, errorMessage);
    }
};

const getIncidents = async (userId: string, filters: IncidentQueryInput): Promise<IncidentWithMonitor[]> => {
    const { status, monitor_id, limit, offset } = filters
    const result = await pool.query<IncidentWithMonitor>(
        `SELECT
            i.*,
            m.name AS monitor_name,
            m.url AS monitor_url
         FROM incidents i
         INNER JOIN monitors m ON i.monitor_id = m.id
         WHERE m.user_id = $1
           AND ($2::varchar IS NULL OR i.status = $2)
           AND ($3::uuid IS NULL OR i.monitor_id = $3)
         ORDER BY i.started_at DESC, i.id DESC
         LIMIT $4 OFFSET $5`,
        [userId, status ?? null, monitor_id ?? null, limit, offset]
    )
    return result.rows
}

const getIncidentById = async (incidentId: string, userId: string): Promise<IncidentWithMonitor | null> => {

    const result = await pool.query<IncidentWithMonitor>(
        `SELECT
            i.*,
            m.name AS monitor_name,
            m.url AS monitor_url
         FROM incidents i
         INNER JOIN monitors m ON i.monitor_id = m.id
         WHERE i.id = $1 AND m.user_id = $2`,
        [incidentId, userId]
    );

    return result.rows[0] ?? null;
};

export { hasContinousFailures, createIncident, resolveIncident, evaluateIncident, getIncidents, getIncidentById }