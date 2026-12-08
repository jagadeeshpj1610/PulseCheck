import { getDueMonitors } from "./monitorServices";
import { checkMonitor } from "./checkService";
import { saveCheckResult } from "./checkResultService";
import type { Monitor } from "../types/models";

const POLLING_INTERVAL = 5000;
const CONCURRENCY_LIMIT = 5;
const BATCH_LIMIT = 100;

let isRunning = false;
let schedulerTimer: ReturnType<typeof setTimeout> | null = null;
let currentCycle: Promise<void> | null = null;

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
    if (isRunning || currentCycle !== null) return;

    isRunning = true;

    const tick = async (): Promise<void> => {
        schedulerTimer = null;

        if (!isRunning) return;

        try {
            currentCycle = runschedulerCycle();

            await currentCycle;

        } catch (error) {
            console.error('Scheduler cycle failed:', error);

        } finally {
            currentCycle = null;

            if (isRunning) {
                schedulerTimer = setTimeout(tick, POLLING_INTERVAL);
            }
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

const stopScheduler = async (): Promise<void> => {
    isRunning = false;

    if (schedulerTimer !== null) {
        clearTimeout(schedulerTimer);
        schedulerTimer = null;
    }

    console.log('Scheduler stop requested');

    if (currentCycle !== null) {
        console.log('Waiting for current cycle to finish...');

        try {
            await currentCycle;
        } catch (error) {
            console.error('Cycle failed during shutdown:', error);
        }
    }

    console.log('Monitoring scheduler stopped');
};

export { runschedulerCycle, startScheduler, processMonitor, stopScheduler };