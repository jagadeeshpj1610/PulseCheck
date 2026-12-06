import assert from 'node:assert/strict'
import { createPinnedLookup } from '../utils/endPointSecurity'

const addresses = [
    { address: '8.8.8.8', family: 4 },
    { address: '1.1.1.1', family: 4 },
    { address: '2001:4860:4860::8888', family: 6 }
]

const pinnedLookup = createPinnedLookup(addresses)

// Test 1: IPv4 selection
pinnedLookup('example.com', { family: 4 }, 
    (error, address, family) => {
        assert.ifError(error)
        assert.equal(address, '8.8.8.8')
        assert.equal(family, 4)

        console.log('PASS: IPv4 selection')
    }
)

// Test 2: IPv6 selection
pinnedLookup('example.com', { family: 6 },
    (error, address, family) => {
        assert.ifError(error)
        assert.equal(address, '2001:4860:4860::8888')
        assert.equal(family, 6)

        console.log('PASS: IPv6 selection')
    }
)

// Test 3: Multiple addresses
pinnedLookup('example.com', { all: true },
    (error, result) => {
        assert.ifError(error)
        assert.deepEqual(result, addresses)

        console.log('PASS: Multiple pinned addresses')
    }
)

// Test 4: Unavailable IP family
const ipv4Lookup = createPinnedLookup([
    { address: '8.8.8.8', family: 4 }
])

ipv4Lookup('example.com', { family: 6 },
    (error) => {
        assert.ok(error)

        console.log('PASS: Unavailable family rejected')
    }
)

console.log('\nAll pinned lookup tests passed!')