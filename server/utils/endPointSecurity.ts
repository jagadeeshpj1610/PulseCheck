
const allowedMethods = new Set(['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE'])
import ipaddr from 'ipaddr.js'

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
        return addr.range() === 'unicast'
    } catch {
        return false
    }
}

export { validateEndpoint, isPublicIp }