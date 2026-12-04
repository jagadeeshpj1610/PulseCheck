CREATE TABLE
    IF NOT EXISTS check_results (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
        monitor_id UUID NOT NULL REFERENCES monitors (id) ON DELETE CASCADE,
        is_up BOOLEAN NOT NULL,
        status_code INTEGER,
        response_time INTEGER,
        error_message TEXT,
        checked_at TIMESTAMPTZ NOT NULL DEFAULT now (),
        CONSTRAINT check_results_status_code_check CHECK (
            status_code IS NULL
            OR (
                status_code >= 100
                AND status_code <= 599
            )
        ),
        CONSTRAINT check_results_response_time_check CHECK (
            response_time IS NULL
            OR response_time >= 0
        )
    );

CREATE INDEX IF NOT EXISTS check_results_monitor_id_idx ON check_results (monitor_id, checked_at DESC);