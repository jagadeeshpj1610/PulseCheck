import { getDueMonitors } from "./monitorServices";
import { checkMonitor } from "./checkService";
import { saveCheckResult } from "./checkResultService";
import type { Monitor } from "../types/models";

const runschedulerCycle = async (): Promise<void> => {
    const start = performance.now()
    const dueMonitors = await getDueMonitors();

    console.log(`Due monitors: ${dueMonitors.length}`)
    let nextIndex = 0

    const worker = async (): Promise<void> => {
        while (nextIndex < dueMonitors.length) {
            const monitor = dueMonitors[nextIndex++]

            if (!monitor) return
            await processMonitor(monitor)
        }
    }
    const workerCount = Math.min(dueMonitors.length, CONCURRECY_LIMIT)
    console.log(`Workers created: ${workerCount}`)
    const workers = Array.from({ length: workerCount }, () => worker())
    await Promise.all(workers)
    const duration = Math.round(performance.now() - start)

    console.log(`Total cycle duration: ${duration} ms`)
}

const POLLING_INTERVAL = 5000
const CONCURRECY_LIMIT = 5

let isRunning = false

const startScheduler = (): void => {
    if (isRunning) return
    isRunning = true
    const tick = async (): Promise<void> => {
        try {
            await runschedulerCycle()
        } catch (error) {
            console.error('Error occurred during scheduler cycle:', error)
        } finally {
            setTimeout(tick, POLLING_INTERVAL)
        }
    }
    console.log('Monitoring scheduler started');

    void tick()
}

const processMonitor = async (monitor: Monitor): Promise<void> => {
    try {
        const result = await checkMonitor(monitor);
        await saveCheckResult(monitor.id, result);
        console.log(`Monitor ${monitor.name} checked successfully. Result:`, result);
    } catch (error) {
        console.error(`Error occurred while checking monitor ${monitor.id}:`, error);
    }
}


export { runschedulerCycle, startScheduler, processMonitor }