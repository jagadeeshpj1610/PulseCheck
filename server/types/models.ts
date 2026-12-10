export interface User {
    id: string;
    name: string;
    email: string;
    password_hash: string;
    created_at: Date;
    updated_at: Date;
}

export interface Monitor {
    id: string;
    user_id: string;
    name: string;
    url: string;
    method: string;
    interval_seconds: number;
    timeout_seconds: number;
    expected_status_code: number;
    is_active: boolean;
    last_checked_at: Date | null;
    created_at: Date;
    updated_at: Date;
}

export interface checkResult {
    id: string;
    monitor_id: string;
    is_up: boolean;
    status_code: number | null;
    response_time: number | null;
    error_message: string | null;
    checked_at: Date;
}

export type CheckOutcome = Omit<checkResult, "id" | "monitor_id" | "checked_at">;

export type CreateMonitorInput =
    Pick<Monitor, "name" | "url"> &
    Partial<Pick<Monitor,
        "method" |
        "interval_seconds" |
        "timeout_seconds" |
        "expected_status_code" |
        "is_active"
    >>;

export type UpdateMonitorInput = Partial<CreateMonitorInput>;

export type IncidentStatus = 'OPEN' | 'RESOLVED';

export interface Incident {
    id: string;
    monitor_id: string;
    status: IncidentStatus;
    started_at: Date;
    resolved_at: Date | null;
    error_message: string | null;
    created_at: Date;
}

export interface IncidentQueryInput {
    status?: IncidentStatus;
    monitor_id?: string;
    limit: number;
    offset: number;
}

export interface IncidentWithMonitor extends Incident {
    monitor_name: string;
    monitor_url: string;
}

export interface MonitorStats {
    total: number;
    active: number;
    paused: number;
    operational: number;
    down: number;
    pending: number;
}

export interface PerformanceStats {
    uptime_percentage: number | null;
    avg_response_time: number | null;
    total_checks: number;
    period: "24h";
}

export interface IncidentStats {
    total: number;
    open: number;
    resolved: number;
}

export interface DashboardSummary {
    monitors: MonitorStats;
    performance: PerformanceStats;
    incidents: IncidentStats;
}

export interface UptimeTrendPoint {
    timestamp: Date;
    uptime_percentage: number | null;
    total_checks: number;
}

export interface UptimeTrend {
    period: "7d";
    granularity: "day";
    points: UptimeTrendPoint[];
}

export interface ResponseTimeTrendPoint {
    timestamp: Date;
    avg_response_time: number | null;
    total_checks: number;
}

export interface ResponseTimeTrend {
    period: "7d";
    granularity: "day";
    points: ResponseTimeTrendPoint[];
}

export interface MonitorPerformanceStats {
    uptime_percentage: number | null;
    avg_response_time: number | null;
    total_checks: number;
    successful_checks: number;
    failed_checks: number;
    period: "24h";
}