CREATE TABLE
    IF NOT EXISTS incidents (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
        monitor_id UUID NOT NULL REFERENCES monitors (id) ON DELETE CASCADE,
        status VARCHAR(20) NOT NULL DEFAULT 'OPEN',
        started_at TIMESTAMP NOT NULL DEFAULT NOW (),
        resolved_at TIMESTAMP,
        error_message TEXT,
        created_at TIMESTAMP NOT NULL DEFAULT NOW (),
        CONSTRAINT incidents_status_check CHECK (status IN ('OPEN', 'RESOLVED')) ,
        CONSTRAINT incidents_resolution_check CHECK (
            (
                status = 'OPEN'
                AND resolved_at IS NULL
            )
            OR (
                status = 'RESOLVED'
                AND resolved_at IS NOT NULL
                AND resolved_at >= started_at
            )
        )
    );
     
CREATE INDEX IF NOT EXISTS incidents_monitor_id_idx ON incidents (monitor_id, started_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS incidents_one_open_idx ON incidents (monitor_id)
WHERE status = 'OPEN';