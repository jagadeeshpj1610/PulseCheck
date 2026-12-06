
const allowedMethods = new Set(['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE'])
import ipaddr from 'ipaddr.js'
import { lookup } from 'node:dns/promises'
import { isIP } from 'node:net'
import { Agent } from 'undici'

const validateEndpoint = (url: string, method: string): URL => {
    let parsedUrl: URL
    try {
        parsedUrl = new URL(url)
    } catch (error) {
        throw new Error("Invalid endpoint URL")
    }
    if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        throw new Error('Only http and https protocols are supported')
    }
    if (!allowedMethods.has(method.toUpperCase())) {
        throw new Error("Unsupported HTTP method")
    }
    if (parsedUrl.username || parsedUrl.password) {
        throw new Error("URL credentials are not allowed")
    }
    return parsedUrl
}

const isPublicIp = (ip: string): boolean => {
    try {
        const addr = ipaddr.process(ip)

        if (addr.range() !== 'unicast') {
            return false
        }

        if (addr instanceof ipaddr.IPv6) {
            return addr.match(
                ipaddr.IPv6.parse('2000::'),
                3
            )
        }

        return true
    } catch {
        return false
    }
}

const resolveAndValidateHost = async (host: string): Promise<{ address: string; family: number }[]> => {

    const hostname = host.replace(/^\[|\]$/g, '')
    const family = isIP(hostname)

    let addresses: { address: string; family: number }[]

    if (family !== 0) {
        addresses = [{ address: hostname, family }]
    } else {
        try {
            addresses = await lookup(hostname, { all: true })
        } catch (error) {
            const message = error instanceof Error
                ? error.message
                : 'Unknown error'

            throw new Error(`Failed to resolve host: ${message}`)
        }
    }

    if (addresses.length === 0) {
        throw new Error('No IP addresses found')
    }

    for (const addr of addresses) {
        if (!isPublicIp(addr.address)) {
            throw new Error(`Restricted IP address: ${addr.address}`)
        }
    }

    return addresses
}

const createPinnedAgent = async (endpoint: URL): Promise<Agent> => {
    const addresses = await resolveAndValidateHost(endpoint.hostname)

    return new Agent({
        connect: {
            lookup: (_hostname, options, callback) => {
                const candidates = addresses.filter(
                    addr => !options.family ||
                        addr.family === options.family
                )

                const selected = candidates[0]

                if (!selected) {
                    callback(
                        new Error('No validated IP for requested family'),
                        '',
                        0
                    )
                    return
                }

                if (options.all) {
                    callback(null, candidates)
                    return
                }

                callback(null, selected.address, selected.family)
            }
        }
    })
}

export { validateEndpoint, isPublicIp, resolveAndValidateHost, createPinnedAgent }