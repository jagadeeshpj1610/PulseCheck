import assert from 'node:assert/strict'
import { setTimeout as delay } from 'node:timers/promises'
import { withAbort } from '../utils/endPointSecurity'

const main = async () => {
    // Test 1: Fast resolution
    const result = await withAbort(
        delay(10, 'Resolved'),
        AbortSignal.timeout(1000)
    )

    assert.equal(result, 'Resolved')
    console.log('PASS: Fast resolution accepted')

    // Test 2: Slow resolution
    await assert.rejects(
        () => withAbort(
            delay(500, 'Resolved'),
            AbortSignal.timeout(50)
        ),
        { name: 'TimeoutError' }
    )

    console.log('PASS: Slow resolution timed out')

    // Test 3: Already aborted
    const controller = new AbortController()
    controller.abort()

    await assert.rejects(
        () => withAbort(
            Promise.resolve('Resolved'),
            controller.signal
        ),
        { name: 'AbortError' }
    )

    console.log('PASS: Aborted signal rejected')

    console.log('\nAll timeout tests passed!')
}

main().catch(error => {
    console.error('TEST FAILED:', error)
    process.exitCode = 1
})