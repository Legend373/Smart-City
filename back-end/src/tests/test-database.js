import dotenv from "dotenv"
import mongoose from "mongoose"

dotenv.config()

const testDatabaseConnection = async () => {
    console.log("\n=== Testing Database Connection ===\n")

    try {
        console.log("Connecting to MongoDB...")
        const conn = await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        })

        console.log(`✅ MongoDB Connected: ${conn.connection.host}`)
        console.log(`   Database: ${conn.connection.name}`)
        console.log(`   Status: ${conn.connection.readyState === 1 ? "Connected" : "Disconnected"}`)

        // Test database operations
        const collections = await conn.connection.db.listCollections().toArray()
        console.log(`   Collections: ${collections.length}`)
        collections.forEach((col) => {
            console.log(`     - ${col.name}`)
        })

        await mongoose.connection.close()
        console.log("\n✅ Database test completed successfully\n")
        return true
    } catch (error) {
        console.error(`❌ Database test failed: ${error.message}`)
        return false
    }
}

export default testDatabaseConnection
