import assert from 'node:assert/strict'
import { Agent, fetch } from 'undici'
import {
    resolveAndValidateHost,
    createPinnedLookup
} from '../utils/endPointSecurity'

const main = async () => {
    const endpoint = new URL('https://example.com')

    const addresses = await resolveAndValidateHost(
        endpoint.hostname
    )

    const pinnedLookup = createPinnedLookup(addresses)

    let lookupCalls = 0

    const agent = new Agent({
        connect: {
            lookup: (hostname, options, callback) => {
                lookupCalls++

                console.log('Pinned lookup invoked:', hostname)

                pinnedLookup(hostname, options, callback)
            }
        }
    })

    try {
        const response = await fetch(endpoint, {
            dispatcher: agent,
            redirect: 'manual',
            signal: AbortSignal.timeout(10000)
        })

        await response.body?.cancel()

        assert.equal(response.status, 200)
        assert.ok(lookupCalls > 0)

        console.log('PASS: HTTPS request successful')
        console.log('PASS: Pinned lookup invoked')

    } finally {
        await agent.destroy()

        assert.equal(agent.destroyed, true)

        console.log('PASS: Agent destroyed')
    }

    console.log('\nAll pinned connection tests passed!')
}

main().catch(error => {
    console.error('TEST FAILED:', error)
    process.exitCode = 1
})