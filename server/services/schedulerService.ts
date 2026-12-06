import { getDueMonitors } from "./monitorServices";
import { checkMonitor } from "./checkService";
import { saveCheckResult } from "./checkResultService";

const runschedulerCycle = async (): Promise<void> => {
    const dueMonitors = await getDueMonitors();

    for (const monitor of dueMonitors) {
        try {
            const result = await checkMonitor(monitor);
            await saveCheckResult(monitor.id, result);
            console.log(`Monitor ${monitor.name} checked successfully. Result:`, result);
        } catch (error) {
            console.error(`Error occurred while checking monitor ${monitor.id}:`, error);
        }
    }
}

const POLLING_INTERVAL = 5000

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


export { runschedulerCycle, startScheduler }