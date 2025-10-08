import express from "express"
import cors from "cors"
import helmet from "helmet"
import rateLimit from "express-rate-limit"
import errorHandler from "./middleware/errorHandler.js"

// Import routes
import aiRoutes from "./routes/aiRoutes.js"
import transportRoutes from "./routes/transportRoutes.js"
import utilityRoutes from "./routes/utilityRoutes.js"
import civicRoutes from "./routes/civicReportRoutes.js"
import eventRoutes from "./routes/eventRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import billRoutes from "./routes/billRoutes.js"
const app = express()

// Security middleware
app.use(helmet())

// CORS
app.use(
    cors({
        origin: process.env.CORS_ORIGIN || "http://localhost:3000",
        credentials: true,
    }),
)

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: "Too many requests from this IP, please try again later.",
})
app.use("/api/", limiter)

// Body parser
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is running",
        timestamp: new Date().toISOString(),
    })
})

// API routes
app.use("/api/ai", aiRoutes)
app.use("/api", transportRoutes)
app.use("/api", billRoutes)
app.use("/api", utilityRoutes)
app.use("/api/civic", civicRoutes)
app.use("/api/events", eventRoutes)
app.use("/api/users", userRoutes)


// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    })
})

// Error handler (must be last)
app.use(errorHandler)

export default app
