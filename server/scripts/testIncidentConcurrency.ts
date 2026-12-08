import { saveCheckResult } from '../services/checkResultService';
import type { CheckOutcome } from '../types/models';
import { pool } from '../config/dbConnection'

const monitorId = process.argv[2];

const main = async (): Promise<void> => {
    if (!monitorId) {
        throw new Error('Monitor ID is required');
    }

    const outcome: CheckOutcome = {
        is_up: false,
        status_code: 500,
        response_time: 100,
        error_message: 'Simulated concurrent failure'
    };

    const results = await Promise.allSettled(
        Array.from({ length: 5 }, () =>
            saveCheckResult(monitorId, outcome)
        )
    );

    console.log('Successful operations:',
        results.filter(r => r.status === 'fulfilled').length
    );

    console.log('Failed operations:',
        results.filter(r => r.status === 'rejected').length
    );

    console.dir(results, { depth: null });
};

main()
    .catch(error => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(() => pool.end());