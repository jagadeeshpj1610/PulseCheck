import { getDueMonitors } from "./monitorServices";
import { checkMonitor } from "./checkService";
import { saveCheckResult } from "./checkResultService";
import type { Monitor } from "../types/models";

const POLLING_INTERVAL = 5000;
const CONCURRENCY_LIMIT = 5;
const BATCH_LIMIT = 100;

let isRunning = false;

const runschedulerCycle = async (): Promise<void> => {
    const start = performance.now();
    const dueMonitors = await getDueMonitors(BATCH_LIMIT);
    console.log(`Due monitors: ${dueMonitors.length}`);
    let nextIndex = 0

    const worker = async (): Promise<void> => {
        while (nextIndex < dueMonitors.length) {
            const monitor = dueMonitors[nextIndex++];

            if (!monitor) return;

            await processMonitor(monitor);
        }
    };

    const workerCount = Math.min(
        dueMonitors.length,
        CONCURRENCY_LIMIT
    );

    console.log(`Workers created: ${workerCount}`);

    const workers = Array.from(
        { length: workerCount },
        () => worker()
    );

    await Promise.all(workers);

    const duration = Math.round(performance.now() - start);

    console.log(`Total cycle duration: ${duration} ms`);
};

const startScheduler = (): void => {
    if (isRunning) return;

    isRunning = true;

    const tick = async (): Promise<void> => {
        try {
            await runschedulerCycle();

        } catch (error) {
            console.error('Error occurred during scheduler cycle:', error);

        } finally {
            setTimeout(tick, POLLING_INTERVAL);
        }
    };

    console.log('Monitoring scheduler started');

    void tick();
};
const processMonitor = async (monitor: Monitor): Promise<void> => {
    try {
        const outcome = await checkMonitor(monitor);
        await saveCheckResult(monitor.id, outcome);
        console.log(`Monitor ${monitor.name}: ${outcome.is_up ? 'UP' : 'DOWN'}`);
    } catch (error) {
        console.error(`Failed to process monitor: ${monitor.id}`, error);
    }
};
export { runschedulerCycle, startScheduler, processMonitor };