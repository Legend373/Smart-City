import dotenv from "dotenv"
import axios from "axios"

dotenv.config()

const testEventbrite = async () => {
    console.log("\n=== Testing Eventbrite API ===\n")

    const eventbriteApi = axios.create({
        baseURL: process.env.EVENTBRITE_BASE_URL,
        headers: {
            Authorization: `Bearer ${process.env.EVENTBRITE_API_KEY}`,
        },
    })

    try {
        // Test 1: Search events
        console.log("1. Testing event search...")
        const searchResponse = await eventbriteApi.get("/events/search/", {
            params: {
                "location.address": "Boston, MA",
                "location.within": "10mi",
                expand: "venue",
            },
        })

        console.log(`   ✅ Found ${searchResponse.data.events.length} events in Boston`)
        if (searchResponse.data.events.length > 0) {
            const firstEvent = searchResponse.data.events[0]
            console.log(`   Example: ${firstEvent.name.text}`)
            console.log(`   Date: ${new Date(firstEvent.start.local).toLocaleDateString()}`)
        }

        // Test 2: Get user info (to verify API key)
        console.log("\n2. Testing API authentication...")
        const userResponse = await eventbriteApi.get("/users/me/")
        console.log(`   ✅ Authenticated as: ${userResponse.data.name || userResponse.data.emails[0].email}`)

        console.log("\n✅ Eventbrite API test completed successfully\n")
        return true
    } catch (error) {
        console.error(`❌ Eventbrite API test failed: ${error.message}`)
        if (error.response) {
            console.error(`   Status: ${error.response.status}`)
            console.error(`   Data:`, error.response.data)
        }
        return false
    }
}

export default testEventbrite
