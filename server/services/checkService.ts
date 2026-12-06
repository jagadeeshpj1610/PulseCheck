import { Monitor, CheckOutcome } from "../types/models";
import { Agent, fetch } from "undici";
import { createPinnedAgent, validateEndpoint } from "../utils/endPointSecurity";

const checkMonitor = async (monitor: Monitor): Promise<CheckOutcome> => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
        controller.abort();
    }, monitor.timeout_seconds * 1000);
    const start = performance.now()
    let agent: Agent | undefined
    try {
        const endpoint = validateEndpoint(monitor.url, monitor.method)
        agent = await createPinnedAgent(endpoint, controller.signal)
        controller.signal.throwIfAborted()


        const response = await fetch(endpoint, {
            method: monitor.method.toUpperCase(),
            signal: controller.signal,
            redirect: 'manual',
            dispatcher: agent
        })
        const responseTime = Math.round(performance.now() - start)
        await response?.body?.cancel()
        const isUp = response.status === monitor.expected_status_code
        return {
            is_up: isUp,
            status_code: response.status,
            response_time: responseTime,
            error_message: isUp ? null : `Expected status code ${monitor.expected_status_code} but got ${response.status}`
        }
    } catch (error) {
        let message = 'Request failed'

        if (controller.signal.aborted) {
            message = `Timed out after ${monitor.timeout_seconds} seconds`
        } else if (error instanceof Error) {
            const cause = error.cause as { code?: string } | undefined
            message = cause?.code || error.message
        }

        return {
            is_up: false,
            status_code: null,
            response_time: null,
            error_message: message
        }
    } finally {
        clearTimeout(timer);
        if (agent) {
            try {
                await agent.destroy()
            } catch (error) {
                console.error('Failed to destroy check agent', error)
            }
        }
    }
}

export { checkMonitor }