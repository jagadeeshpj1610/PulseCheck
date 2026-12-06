import assert from 'node:assert/strict'
import { resolveAndValidateHost } from '../utils/endPointSecurity'

const main = async () => {
    // Test 1: All public IPs
    const publicResolver = async () => [
        { address: '8.8.8.8', family: 4 },
        { address: '1.1.1.1', family: 4 }
    ]

    const addresses = await resolveAndValidateHost(
        'example.com',
        publicResolver
    )

    assert.equal(addresses.length, 2)
    console.log('PASS: All public IPs accepted')

    // Test 2: Mixed public and private IPs
    const mixedResolver = async () => [
        { address: '8.8.8.8', family: 4 },
        { address: '127.0.0.1', family: 4 }
    ]

    await assert.rejects(
        () => resolveAndValidateHost(
            'example.com',
            mixedResolver
        ),
        /Restricted IP address/
    )

    console.log('PASS: Mixed DNS results rejected')

    // Test 3: Empty DNS response
    const emptyResolver = async () => []

    await assert.rejects(
        () => resolveAndValidateHost(
            'example.com',
            emptyResolver
        ),
        /No IP addresses found/
    )

    console.log('PASS: Empty DNS response rejected')

    console.log('\nAll controlled DNS tests passed!')
}

main().catch(error => {
    console.error('TEST FAILED:', error)
    process.exitCode = 1
})