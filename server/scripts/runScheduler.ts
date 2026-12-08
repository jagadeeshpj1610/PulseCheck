import { pool } from '../config/dbConnection'
import { runschedulerCycle } from '../services/schedulerService'

const main = async (): Promise<void> => {
    console.log('Starting scheduler cycle...')

    await runschedulerCycle()

    console.log('Scheduler cycle completed.')
}

main()
    .catch(error => {
        console.error('Scheduler cycle failed:', error)
        process.exitCode = 1
    })
    .finally(async () => {
        await pool.end()
    })