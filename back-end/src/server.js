import 'dotenv/config'; // at the very top of your entry file
import app from "./app.js"
import connectDB from "./config/db.js"
import logger from "./utils/logger.js"


connectDB()

const PORT = process.env.PORT || 5000

const server = app.listen(PORT, () => {
    logger.info(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`)
})

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
    logger.error(`Unhandled Rejection: ${err.message}`)
    server.close(() => process.exit(1))
})

// Handle uncaught exceptions
process.on("uncaughtException", (err) => {
    logger.error(`Uncaught Exception: ${err.message}`)
    process.exit(1)
})
