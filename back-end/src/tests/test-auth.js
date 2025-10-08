import dotenv from "dotenv"
import axios from "axios"

dotenv.config()

const API_URL = `http://localhost:${process.env.PORT || 5000}/api`

const testAuth = async () => {
    console.log("\n=== Testing Authentication System ===\n")

    const testUser = {
        name: "Test User",
        email: `test${Date.now()}@example.com`,
        password: "Test123!@#",
    }

    try {
        // Test 1: Register
        console.log("1. Testing user registration...")
        const registerResponse = await axios.post(`${API_URL}/auth/register`, testUser)
        console.log(`   ✅ User registered successfully`)
        console.log(`   User ID: ${registerResponse.data.data.user.id}`)
        console.log(`   Token received: ${registerResponse.data.data.token.substring(0, 20)}...`)

        const token = registerResponse.data.data.token

        // Test 2: Login
        console.log("\n2. Testing user login...")
        const loginResponse = await axios.post(`${API_URL}/auth/login`, {
            email: testUser.email,
            password: testUser.password,
        })
        console.log(`   ✅ User logged in successfully`)
        console.log(`   Token received: ${loginResponse.data.data.token.substring(0, 20)}...`)

        // Test 3: Get Profile
        console.log("\n3. Testing get profile (protected route)...")
        const profileResponse = await axios.get(`${API_URL}/auth/profile`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
        console.log(`   ✅ Profile retrieved successfully`)
        console.log(`   Name: ${profileResponse.data.data.name}`)
        console.log(`   Email: ${profileResponse.data.data.email}`)

        // Test 4: Update Profile
        console.log("\n4. Testing profile update...")
        const updateResponse = await axios.patch(
            `${API_URL}/auth/profile`,
            {
                name: "Updated Test User",
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            },
        )
        console.log(`   ✅ Profile updated successfully`)
        console.log(`   New name: ${updateResponse.data.data.name}`)

        console.log("\n✅ Authentication test completed successfully\n")
        return true
    } catch (error) {
        console.error(`❌ Authentication test failed: ${error.message}`)
        if (error.response) {
            console.error(`   Status: ${error.response.status}`)
            console.error(`   Data:`, error.response.data)
        }
        return false
    }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
    testAuth().then(() => process.exit(0))
}

export default testAuth
