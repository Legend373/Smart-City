import dotenv from "dotenv"
import axios from "axios"

dotenv.config()

const API_URL = `http://localhost:${process.env.PORT || 5000}`

const testServer = async () => {
    console.log("\n=== Testing Server Health ===\n")

    try {
        console.log(`Checking server at ${API_URL}...`)

        // Test health endpoint
        const healthResponse = await axios.get(`${API_URL}/api/health`)
        console.log(`✅ Server is running`)
        console.log(`   Status: ${healthResponse.data.status}`)
        console.log(`   Environment: ${healthResponse.data.environment}`)
        console.log(`   Timestamp: ${healthResponse.data.timestamp}`)

        console.log("\n✅ Server health check completed successfully\n")
        return true
    } catch (error) {
        console.error(`❌ Server health check failed: ${error.message}`)
        if (error.code === "ECONNREFUSED") {
            console.error(`   Make sure the server is running on port ${process.env.PORT || 5000}`)
            console.error(`   Start the server with: npm start`)
        }
        return false
    }
}

testServer()
