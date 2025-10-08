import dotenv from "dotenv"
import axios from "axios"

dotenv.config()

const testEIA = async () => {
    console.log("\n=== Testing EIA API (Energy Information Administration) ===\n")

    const eiaApi = axios.create({
        baseURL: process.env.EIA_BASE_URL,
    })

    try {
        // Test 1: Get electricity data
        console.log("1. Testing electricity data retrieval...")
        const response = await eiaApi.get("/v2/electricity/retail-sales/data/", {
            params: {
                api_key: process.env.EIA_API_KEY,
                frequency: "monthly",
                "data[0]": "price",
                "facets[stateid][]": "MA",
                "facets[sectorid][]": "RES",
                sort: [{ column: "period", direction: "desc" }],
                offset: 0,
                length: 5,
            },
        })

        console.log(`   ✅ Retrieved electricity pricing data`)
        console.log(`   Records found: ${response.data.response.data.length}`)
        if (response.data.response.data.length > 0) {
            const latest = response.data.response.data[0]
            console.log(`   Latest data: ${latest.period} - $${latest.price}/kWh`)
        }

        console.log("\n✅ EIA API test completed successfully\n")
        return true
    } catch (error) {
        console.error(`❌ EIA API test failed: ${error.message}`)
        if (error.response) {
            console.error(`   Status: ${error.response.status}`)
            console.error(`   Data:`, error.response.data)
        }
        return false
    }
}

export default testEIA
