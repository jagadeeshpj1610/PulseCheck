import { getDueMonitors } from "./monitorServices";
import { checkMonitor } from "./checkService";
import { saveCheckResult } from "./checkResultService";

const runschedulerCycle = async () :Promise<void> => {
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

export { runschedulerCycle }