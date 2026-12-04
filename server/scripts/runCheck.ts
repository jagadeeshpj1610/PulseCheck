import { pool } from '../config/dbConnection'
import { checkMonitor } from '../services/checkService'
import { Monitor } from '../types/models'
import { saveCheckResult } from '../services/checkResultService'

const id = process.argv[2]

async function main() {
    if (!id) {
        console.log('Usage: npx tsx scripts/runCheck.ts <monitor-id>')
        return
    }
    const result = await pool.query<Monitor>('SELECT * FROM monitors WHERE id = $1', [id])
    const monitor = result.rows[0]
    if (!monitor) {
        console.log('Monitor not found')
        return
    }
    const outcome = await checkMonitor(monitor)
    console.log(outcome)
    const saved = await saveCheckResult(monitor.id, outcome)
    console.log('saved row:', saved)
}

main().finally(() => pool.end())