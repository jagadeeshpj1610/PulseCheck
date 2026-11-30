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

export type CreateMonitorInput =
    Pick<Monitor, "name" | "url"> &
    Partial<Pick<Monitor,
        "method" |
        "interval_seconds" |
        "timeout_seconds" |
        "expected_status_code"
    >>;

export type UpdateMonitorInput = Partial<CreateMonitorInput>;
