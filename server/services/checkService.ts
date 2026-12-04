import { Monitor, CheckOutcome } from "../types/models";

const checkMonitor = async (monitor: Monitor): Promise<CheckOutcome> => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
        controller.abort();
    }, monitor.timeout_seconds * 1000);
    const start = performance.now()
    try {
        const response = await fetch(monitor.url, {
            method: monitor.method,
            signal: controller.signal,
            redirect: 'manual'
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
        const e = error as Error & { cause?: { code?: string } }
        let message: string
        if (e.name === 'AbortError') {
            message = `Timed out after ${monitor.timeout_seconds} seconds`
        } else {
            message = e.cause?.code || e.message || 'Request failed'
        }
        return { is_up: false, status_code: null, response_time: null, error_message: message }
    } finally {
        clearTimeout(timer);
    }
}

export { checkMonitor }