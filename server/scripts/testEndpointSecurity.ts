import assert from 'node:assert/strict'
import {
    validateEndpoint,
    createPinnedAgent
} from '../utils/endPointSecurity'

const main = async () => {
    // URL and method validation
    const methods = [
        'GET', 'HEAD', 'POST',
        'PUT', 'PATCH', 'DELETE'
    ]

    for (const method of methods) {
        assert.doesNotThrow(() =>
            validateEndpoint('https://example.com', method)
        )
    }

    const invalidUrls = [
        'invalid-url',
        'ftp://example.com',
        'file:///etc/passwd',
        'https://user:password@example.com'
    ]

    for (const url of invalidUrls) {
        assert.throws(() => validateEndpoint(url, 'GET'))
        console.log(`PASS: Rejected ${url}`)
    }

    assert.throws(() =>
        validateEndpoint('https://example.com', 'CONNECT')
    )

    console.log('PASS: URL and method validation')

    // Restricted IP and hostname validation
    const restrictedUrls = [
        'http://localhost',
        'http://127.0.0.1',
        'http://10.0.0.1',
        'http://192.168.1.1',
        'http://172.16.0.1',
        'http://169.254.169.254',
        'http://100.64.0.1',
        'http://0.0.0.0',
        'http://[::1]',
        'http://[fc00::1]',
        'http://[::ffff:127.0.0.1]',
        'http://2130706433',
        'http://0x7f000001'
    ]

    for (const url of restrictedUrls) {
        await assert.rejects(async () => {
            const endpoint = validateEndpoint(url, 'GET')
            const agent = await createPinnedAgent(endpoint)
            await agent.destroy()
        }, /Restricted IP address/)

        console.log(`PASS: Blocked ${url}`)
    }

    // Public endpoint validation
    const publicUrls = [
        'https://example.com',
        'https://8.8.8.8'
    ]

    for (const url of publicUrls) {
        const endpoint = validateEndpoint(url, 'GET')
        const agent = await createPinnedAgent(endpoint)

        await agent.destroy()
        console.log(`PASS: Allowed ${url}`)
    }

    console.log('\nAll security utility tests passed!')
}

main().catch(error => {
    console.error('TEST FAILED:', error)
    process.exitCode = 1
})