import 'dotenv/config'
import app from './app.js'
import { sequelize } from './config/database.js'
import { logger } from './utils/logger.js'
import { supplementalService } from './modules/supplemental/supplemental.service.js'

const PORT = process.env.PORT || 3000

async function bootstrap() {
  try {
    // Test DB connection
    await sequelize.authenticate()
    logger.info('✅ Database connection established.')

    const runLifecycle = () => supplementalService.schedulerTick()
      .then((changes) => { if (changes.length) logger.info(`Trip lifecycle updated: ${changes.length}`) })
      .catch((error) => logger.error('Trip lifecycle scheduler failed', { message: error.message }))
    runLifecycle()
    setInterval(runLifecycle, 60 * 60 * 1000).unref()

    app.listen(PORT, () => {
      logger.info(`🚀 Server running on http://localhost:${PORT}`)
    })
  } catch (error) {
    logger.error('❌ Unable to start server:', error)
    process.exit(1)
  }
}

bootstrap()
