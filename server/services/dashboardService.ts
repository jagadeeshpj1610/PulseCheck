import { pool } from '../config/dbConnection'
import type { MonitorStats, PerformanceStats, IncidentStats, DashboardSummary, UptimeTrend, UptimeTrendPoint, ResponseTimeTrend, ResponseTimeTrendPoint } from '../types/models'

const getMonitorStats = async (userId: string): Promise<MonitorStats> => {
    const result = await pool.query<MonitorStats>(`
    SELECT COUNT(*)::int AS total,
    COUNT(*) FILTER (WHERE m.is_active = true):: int as active,
    COUNT(*)  FILTER (WHERE m.is_active = false):: int as paused,
    COUNT(*) FILTER (WHERE m.is_active = true AND latest.is_up = true)::int AS operational,
    COUNT(*) FILTER (WHERE m.is_active = true AND latest.is_up = false)::int AS down,
    COUNT(*) FILTER (WHERE m.is_active = true AND latest.is_up IS NULL)::int AS pending
    FROM monitors m
    
    LEFT JOIN LATERAL(
    SELECT is_up FROM check_results WHERE monitor_id = m.id ORDER BY checked_at DESC, id DESC LIMIT 1) latest ON true
    
    WHERE m.user_id = $1`, [userId]);
    return result.rows[0]!
}

const getPerformanceStats = async (userId: string): Promise<PerformanceStats> => {
    const result = await pool.query<PerformanceStats>(`
        SELECT 
        ROUND(100.0 * COUNT(*) FILTER (WHERE cr.is_up = true) / NULLIF(COUNT(*), 0), 2)::float8 AS uptime_percentage,
        ROUND(AVG(cr.response_time))::float8 AS avg_response_time, COUNT(*)::int AS total_checks, '24h' AS period FROM check_results cr
        INNER JOIN monitors m ON cr.monitor_id = m.id WHERE m.user_id = $1 AND cr.checked_at >= NOW() - INTERVAL '24 hours'
        `, [userId]);
    return result.rows[0]!;
}

const getIncidentStats = async (userId: string): Promise<IncidentStats> => {
    const result = await pool.query<IncidentStats>(`
        SELECT COUNT(*)::int AS total,
        COUNT(*) FILTER (WHERE i.status = 'OPEN')::int AS open,
        COUNT(*) FILTER (WHERE i.status = 'RESOLVED')::int AS resolved
        FROM incidents i
        INNER JOIN monitors m ON i.monitor_id = m.id WHERE m.user_id = $1`, [userId])
    return result.rows[0]!;
}

const getDashboardSummary = async (userId: string): Promise<DashboardSummary> => {
    const [monitors, performance, incidents] = await Promise.all([getMonitorStats(userId), getPerformanceStats(userId), getIncidentStats(userId)])
    return { monitors, performance, incidents }
}

const getUptimeTrend = async (
    userId: string
): Promise<UptimeTrend> => {

    const result = await pool.query<UptimeTrendPoint>(
        `WITH bounds AS (
            SELECT DATE_TRUNC(
                'day', NOW() AT TIME ZONE 'UTC'
            ) AS today
        ),
        days AS (
            SELECT GENERATE_SERIES(
                today - INTERVAL '6 days',
                today,
                INTERVAL '1 day'
            ) AS day
            FROM bounds
        ),
        daily_stats AS (
            SELECT
                DATE_TRUNC(
                    'day', cr.checked_at AT TIME ZONE 'UTC'
                ) AS day,
                ROUND(
                    100.0 * COUNT(*) FILTER (
                        WHERE cr.is_up = true
                    ) / COUNT(*),
                    2
                )::float8 AS uptime_percentage,
                COUNT(*)::int AS total_checks
            FROM check_results cr
            INNER JOIN monitors m
                ON cr.monitor_id = m.id
            CROSS JOIN bounds b
            WHERE m.user_id = $1
                AND cr.checked_at >= (
                    (b.today - INTERVAL '6 days')
                    AT TIME ZONE 'UTC'
                )
                AND cr.checked_at <= NOW()
            GROUP BY 1
        )
        SELECT
            d.day AT TIME ZONE 'UTC' AS timestamp,
            s.uptime_percentage,
            COALESCE(s.total_checks, 0) AS total_checks
        FROM days d
        LEFT JOIN daily_stats s ON d.day = s.day
        ORDER BY d.day ASC`,
        [userId]
    );

    return {
        period: "7d",
        granularity: "day",
        points: result.rows
    };
};

const getResponseTimeTrend = async (userId: string): Promise<ResponseTimeTrend> => {
    const result = await pool.query<ResponseTimeTrendPoint>(
        `WITH bounds AS (
            SELECT DATE_TRUNC(
                'day', NOW() AT TIME ZONE 'UTC'
            ) AS today
        ),
        days AS (
            SELECT GENERATE_SERIES(
                today - INTERVAL '6 days',
                today,
                INTERVAL '1 day'
            ) AS day
            FROM bounds
        ),
        daily_stats AS (
            SELECT
                DATE_TRUNC(
                    'day', cr.checked_at AT TIME ZONE 'UTC'
                ) AS day,
                ROUND(AVG(cr.response_time))::float8
                    AS avg_response_time,
                COUNT(*)::int AS total_checks
            FROM check_results cr
            INNER JOIN monitors m
                ON cr.monitor_id = m.id
            CROSS JOIN bounds b
            WHERE m.user_id = $1
                AND cr.checked_at >= (
                    (b.today - INTERVAL '6 days')
                    AT TIME ZONE 'UTC'
                )
                AND cr.checked_at <= NOW()
            GROUP BY 1
        )
        SELECT
            d.day AT TIME ZONE 'UTC' AS timestamp,
            s.avg_response_time,
            COALESCE(s.total_checks, 0) AS total_checks
        FROM days d
        LEFT JOIN daily_stats s ON d.day = s.day
        ORDER BY d.day ASC`,
        [userId]
    );

    return {
        period: "7d",
        granularity: "day",
        points: result.rows
    };
};

export { getMonitorStats, getPerformanceStats, getIncidentStats, getDashboardSummary, getUptimeTrend, getResponseTimeTrend }