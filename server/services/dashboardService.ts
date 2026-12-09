import { pool } from '../config/dbConnection'
import type { MonitorStats } from '../types/models'

const getMonitorStats = async (userId: string): Promise<MonitorStats> => {
    const result = await pool.query<MonitorStats>(`
    SELECT COUNT(*)::int AS total,
    COUNT(*) FILTER (WHERE m.is_active = true):: int as active,
    COUNT(*)  FILTER (WHERE m.is_active = false):: int as paused
    COUNT(*) FILTER (WHERE m.is_active = true AND latest.is_up = true)::int AS operational,
    COUNT(*) FILTER (WHERE m.is_active = trueAND latest.is_up = false)::int AS down,
    COUNT(*) FILTER (WHERE m.is_active = true AND latest.is_up IS NULL)::int AS pending
    FROM monitors m
    
    LEFT JOIN LATERAL(
    SELECT is_up FROM check_results WHERE monitor_id = m.id ORDER BY checked_at DESC, id DESC LIMIT 1) latest ON true
    
    WHERE m.user_id = $1`, [userId]);
    return result.rows[0]!
}

export { getMonitorStats }