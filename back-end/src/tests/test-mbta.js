import dotenv from "dotenv"
import axios from "axios"

dotenv.config()

const testMBTA = async () => {
    console.log("\n=== Testing MBTA API ===\n")

    const mbtaApi = axios.create({
        baseURL: process.env.MBTA_BASE_URL,
        headers: {
            "x-api-key": process.env.MBTA_API_KEY,
        },
    })

    try {
        // Test 1: Get Routes
        console.log("1. Testing getRoutes...")
        const routesResponse = await mbtaApi.get("/routes", {
            params: { "filter[type]": "1" }, // Subway routes
        })
        console.log(`   ✅ Found ${routesResponse.data.data.length} subway routes`)
        if (routesResponse.data.data.length > 0) {
            const firstRoute = routesResponse.data.data[0]
            console.log(`   Example: ${firstRoute.attributes.long_name} (${firstRoute.id})`)
        }

        // Test 2: Get Stops for a route
        console.log("\n2. Testing getStops...")
        const stopsResponse = await mbtaApi.get("/stops", {
            params: { "filter[route]": "Red" },
        })
        console.log(`   ✅ Found ${stopsResponse.data.data.length} stops on Red Line`)
        if (stopsResponse.data.data.length > 0) {
            const firstStop = stopsResponse.data.data[0]
            console.log(`   Example: ${firstStop.attributes.name}`)
        }

        // Test 3: Get Alerts
        console.log("\n3. Testing getAlerts...")
        const alertsResponse = await mbtaApi.get("/alerts")
        console.log(`   ✅ Found ${alertsResponse.data.data.length} active alerts`)

        console.log("\n✅ MBTA API test completed successfully\n")
        return true
    } catch (error) {
        console.error(`❌ MBTA API test failed: ${error.message}`)
        if (error.response) {
            console.error(`   Status: ${error.response.status}`)
            console.error(`   Data:`, error.response.data)
        }
        return false
    }
}

export default testMBTA
